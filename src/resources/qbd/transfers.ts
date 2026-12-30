import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop transfers record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Transfer extends QbdRecord {
  name?: string;
}

export class Transfers extends RecordResource<Transfer> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "transfers");
  }

  /** List transfers on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Transfer>> {
    return super.list(params, options) as Promise<CursorPage<Transfer>>;
  }
  /** Get one Transfer by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Transfer> {
    return super.retrieve(recordId, options) as Promise<Transfer>;
  }
  /** Create a Transfer. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Transfer> {
    return super.create(input, options) as Promise<Transfer>;
  }
  /** Update a Transfer. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Transfer> {
    return super.update(recordId, input, options) as Promise<Transfer>;
  }
  /** Void a Transfer. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Transfer> {
    return super.void(recordId, editSequence, options) as Promise<Transfer>;
  }
  /** Delete a Transfer. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Transfer> {
    return super.delete(recordId, editSequence, options) as Promise<Transfer>;
  }
}
