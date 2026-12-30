import type { RecordTransport } from "./qbd/records";
import type { RequestOptions } from "../core/request";
import { QbdConnection } from "./qbd/qbd";

export interface Connection {
  id?: string;
  [key: string]: unknown;
}

/** Connections are live links to QuickBooks company files. */
export class Connections {
  constructor(private readonly transport: RecordTransport) {}

  list(options?: RequestOptions): Promise<unknown> {
    return this.transport.request("GET", "/v1/connections", undefined, options);
  }

  /** Bind to one connection so record calls cannot mix up company files. */
  forConnection(connectionId: string): QbdConnection {
    return new QbdConnection(this.transport, connectionId);
  }
}
