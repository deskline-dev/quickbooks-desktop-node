import type { RecordTransport } from "./qbd/records";
import type { RequestOptions } from "../core/request";

export interface AuthSession {
  id?: string;
  url?: string;
  [key: string]: unknown;
}

/**
 * A hosted connect auth session gives one end user a Deskline-hosted
 * page where they connect their QuickBooks Desktop company file. You
 * create the session, send the end user to its `url`, and Deskline
 * handles the Web Connector setup with them.
 */
export class AuthSessions {
  constructor(private readonly transport: RecordTransport) {}

  create(input: Record<string, unknown>, options?: RequestOptions): Promise<AuthSession> {
    return this.transport.request<AuthSession>(
      "POST", "/v1/auth-sessions", input, options);
  }

  list(options?: RequestOptions): Promise<unknown> {
    return this.transport.request("GET", "/v1/auth-sessions", undefined, options);
  }

  retrieve(id: string, options?: RequestOptions): Promise<AuthSession> {
    return this.transport.request<AuthSession>(
      "GET", `/v1/auth-sessions/${encodeURIComponent(id)}`, undefined, options);
  }

  revoke(id: string, options?: RequestOptions): Promise<AuthSession> {
    return this.transport.request<AuthSession>(
      "POST", `/v1/auth-sessions/${encodeURIComponent(id)}/revoke`, {}, options);
  }

  regenerate(id: string, options?: RequestOptions): Promise<AuthSession> {
    return this.transport.request<AuthSession>(
      "POST", `/v1/auth-sessions/${encodeURIComponent(id)}/regenerate`, {}, options);
  }
}
