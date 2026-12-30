/**
 * Deskline QuickBooks Desktop client.
 *
 * Server-side only: the API key is a secret, so never ship it in a
 * browser or a mobile app. One client serves every connection; bind
 * to a connection with `connections.forConnection(id)` (or the
 * `forConnection` shortcut) so record calls cannot mix up company
 * files.
 */
import { DesklineError, APIConnectionError, APIConnectionTimeoutError } from "./core/errors";
import { CursorPage, type CursorPageResponse } from "./core/pagination";
import type { FetchLike, RequestOptions } from "./core/request";
import type { ListParams, RecordTransport } from "./resources/qbd/records";
import { EndUsers } from "./resources/end-users";
import { AuthSessions } from "./resources/auth-sessions";
import { Connections } from "./resources/connections";
import { Webhooks } from "./resources/webhooks";
import { QbdConnection } from "./resources/qbd/qbd";
import { VERSION } from "./version";

export interface ClientOptions {
  /**
   * Deskline API key. Defaults to process.env["DESKLINE_API_KEY"].
   * Keys are scoped (read, read_write, delete) and the scope is
   * enforced on every call.
   */
  apiKey?: string;
  /**
   * API base URL. Defaults to process.env["DESKLINE_BASE_URL"], or
   * https://deskline.dev when neither is set.
   */
  baseUrl?: string;
  /**
   * Milliseconds a single request may run before it times out.
   * Record calls can wait on a Web Connector check-in, so the
   * default is a patient 120 seconds, matching the Deskline API.
   */
  timeout?: number;
  /**
   * Retries for a failed request. Default 2. Only safe requests are
   * retried: reads, and writes carrying an idempotency key (writes
   * get one automatically unless you opt out).
   */
  maxRetries?: number;
  /** Base delay in milliseconds for exponential backoff. Default 250. */
  retryBaseMs?: number;
  /** Headers sent on every request, merged over the defaults. */
  defaultHeaders?: Record<string, string>;
  /** Custom fetch implementation. Defaults to the global fetch. */
  fetch?: FetchLike;
  /** Sleep function, injectable for tests. */
  sleep?: (ms: number) => Promise<void>;
}

const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);

export class DesklineQuickBooksClient implements RecordTransport {
  readonly endUsers: EndUsers;
  readonly authSessions: AuthSessions;
  readonly connections: Connections;
  readonly webhooks: Webhooks;

  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly timeout: number;
  private readonly maxRetries: number;
  private readonly retryBaseMs: number;
  private readonly defaultHeaders: Record<string, string>;
  private readonly fetchImpl: FetchLike;
  private readonly sleep: (ms: number) => Promise<void>;

  constructor(options: ClientOptions = {}) {
    const apiKey = options.apiKey ?? process.env["DESKLINE_API_KEY"];
    if (!apiKey) {
      throw new Error(
        "A Deskline API key is required: pass apiKey or set DESKLINE_API_KEY.",
      );
    }
    this.apiKey = apiKey;
    this.baseUrl = (
      options.baseUrl ?? process.env["DESKLINE_BASE_URL"] ?? "https://deskline.dev"
    ).replace(/\/$/, "");
    this.timeout = options.timeout ?? 120_000;
    this.maxRetries = options.maxRetries ?? 2;
    this.retryBaseMs = options.retryBaseMs ?? 250;
    this.defaultHeaders = options.defaultHeaders ?? {};
    const globalFetch = (globalThis as { fetch?: unknown }).fetch;
    this.fetchImpl =
      options.fetch ??
      (typeof globalFetch === "function"
        ? (globalFetch as FetchLike)
        : (() => {
            throw new Error("No fetch implementation available; pass options.fetch.");
          }) as FetchLike);
    this.sleep =
      options.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
    this.endUsers = new EndUsers(this);
    this.authSessions = new AuthSessions(this);
    this.connections = new Connections(this);
    this.webhooks = new Webhooks(this);
  }

  /** Shortcut for connections.forConnection(connectionId). */
  forConnection(connectionId: string): QbdConnection {
    return this.connections.forConnection(connectionId);
  }

  /** Service health. */
  health(options?: RequestOptions): Promise<{ ok: boolean }> {
    return this.request<{ ok: boolean }>("GET", "/health", undefined, options);
  }

  /** Generic request helper for any documented operation. */
  async request<T>(
    method: string,
    path: string,
    body?: unknown,
    options: RequestOptions = {},
  ): Promise<T> {
    const timeout = options.timeout ?? this.timeout;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    const headers: Record<string, string> = {
      authorization: `Bearer ${this.apiKey}`,
      "content-type": "application/json",
      accept: "application/json",
      "user-agent": `deskline-quickbooks-desktop-node/${VERSION}`,
      ...this.defaultHeaders,
      ...(options.headers ?? {}),
    };
    let safeToRetry = method.toUpperCase() === "GET";
    if (method.toUpperCase() !== "GET") {
      if (typeof options.idempotencyKey === "string" && options.idempotencyKey) {
        headers["idempotency-key"] = options.idempotencyKey;
        safeToRetry = true;
      } else if (options.idempotencyKey !== false) {
        headers["idempotency-key"] = globalThis.crypto?.randomUUID
          ? globalThis.crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        safeToRetry = true;
      }
    }
    const payload = body === undefined ? undefined : JSON.stringify(body);
    let lastError: unknown = null;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      let status = 0;
      let respHeaders: { get(name: string): string | null } | null = null;
      let text = "";
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeout);
        try {
          const res = await this.fetchImpl(this.baseUrl + path, {
            method: method.toUpperCase(),
            headers,
            body: payload,
            signal: options.signal ?? controller.signal,
          });
          status = res.status;
          respHeaders = res.headers;
          text = await res.text();
        } finally {
          clearTimeout(timer);
        }
      } catch (err) {
        const timedOut =
          err instanceof Error && (err.name === "AbortError" || err.name === "TimeoutError");
        lastError = timedOut
          ? new APIConnectionTimeoutError(
              `Deskline request timed out after ${timeout} ms.`, err)
          : new APIConnectionError("Deskline request did not complete.", err);
        if (!safeToRetry || attempt === maxRetries) throw lastError;
        await this.sleep(this.backoffMs(attempt, null));
        continue;
      }
      let parsed: unknown = {};
      if (text) {
        try {
          parsed = JSON.parse(text);
        } catch {
          parsed = {};
        }
      }
      if (status >= 200 && status < 300) return parsed as T;
      const error = new DesklineError(
        status, parsed, respHeaders?.get("x-request-id") ?? null);
      lastError = error;
      if (!safeToRetry || !RETRYABLE_STATUSES.has(status) || attempt === maxRetries) {
        throw error;
      }
      await this.sleep(this.backoffMs(attempt, respHeaders));
    }
    throw lastError instanceof Error ? lastError : new Error("Request failed.");
  }

  /** One page of a list endpoint, with cursor following built in. */
  async listPage<T>(
    path: string,
    params: ListParams = {},
    options: RequestOptions = {},
  ): Promise<CursorPage<T>> {
    const query = new URLSearchParams();
    if (params.limit !== undefined) query.set("limit", String(params.limit));
    if (params.cursor) query.set("cursor", params.cursor);
    if (params.sort) query.set("sort", params.sort);
    if (params.updatedAfter) query.set("updatedAfter", params.updatedAfter);
    const qs = query.toString();
    const body = await this.request<CursorPageResponse<T>>(
      "GET", qs ? `${path}?${qs}` : path, undefined, options);
    const fetchNext = body?.nextCursor
      ? () => this.listPage<T>(path, { ...params, cursor: body.nextCursor ?? undefined }, options)
      : null;
    return new CursorPage<T>(body, fetchNext);
  }

  private backoffMs(
    attempt: number,
    headers: { get(name: string): string | null } | null,
  ): number {
    const retryAfter = headers?.get("retry-after");
    if (retryAfter) {
      const seconds = Number(retryAfter);
      if (Number.isFinite(seconds)) return Math.min(Math.max(seconds, 0) * 1000, 30_000);
      const when = Date.parse(retryAfter);
      if (Number.isFinite(when)) {
        return Math.min(Math.max(when - Date.now(), 0), 30_000);
      }
    }
    return this.retryBaseMs * 2 ** attempt + Math.random() * this.retryBaseMs;
  }
}

export default DesklineQuickBooksClient;
