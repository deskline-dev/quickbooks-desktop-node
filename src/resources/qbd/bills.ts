import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop bills record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Bill extends QbdRecord {
  name?: string;
}

export class Bills extends RecordResource<Bill> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "bills");
  }

  /** List bills on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Bill>> {
    return super.list(params, options) as Promise<CursorPage<Bill>>;
  }
  /** Get one Bill by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Bill> {
    return super.retrieve(recordId, options) as Promise<Bill>;
  }
  /** Create a Bill. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Bill> {
    return super.create(input, options) as Promise<Bill>;
  }
  /** Update a Bill. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Bill> {
    return super.update(recordId, input, options) as Promise<Bill>;
  }
  /** Void a Bill. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Bill> {
    return super.void(recordId, editSequence, options) as Promise<Bill>;
  }
  /** Delete a Bill. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Bill> {
    return super.delete(recordId, editSequence, options) as Promise<Bill>;
  }
}
