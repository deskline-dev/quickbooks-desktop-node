import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop host record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Host extends QbdRecord {
  name?: string;
}

export class Host extends RecordResource<Host> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "host");
  }

  /** List host on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Host>> {
    return super.list(params, options) as Promise<CursorPage<Host>>;
  }
  /** Get one Host by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Host> {
    return super.retrieve(recordId, options) as Promise<Host>;
  }
}
