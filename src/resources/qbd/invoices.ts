import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop invoices record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Invoice extends QbdRecord {
  name?: string;
}

export class Invoices extends RecordResource<Invoice> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "invoices");
  }

  /** List invoices on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Invoice>> {
    return super.list(params, options) as Promise<CursorPage<Invoice>>;
  }
  /** Get one Invoice by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Invoice> {
    return super.retrieve(recordId, options) as Promise<Invoice>;
  }
  /** Create a Invoice. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Invoice> {
    return super.create(input, options) as Promise<Invoice>;
  }
  /** Update a Invoice. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Invoice> {
    return super.update(recordId, input, options) as Promise<Invoice>;
  }
  /** Void a Invoice. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Invoice> {
    return super.void(recordId, editSequence, options) as Promise<Invoice>;
  }
  /** Delete a Invoice. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Invoice> {
    return super.delete(recordId, editSequence, options) as Promise<Invoice>;
  }
}
