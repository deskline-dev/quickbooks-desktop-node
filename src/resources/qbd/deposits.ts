import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop deposits record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Deposit extends QbdRecord {
  name?: string;
}

export class Deposits extends RecordResource<Deposit> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "deposits");
  }

  /** List deposits on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Deposit>> {
    return super.list(params, options) as Promise<CursorPage<Deposit>>;
  }
  /** Get one Deposit by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Deposit> {
    return super.retrieve(recordId, options) as Promise<Deposit>;
  }
  /** Create a Deposit. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Deposit> {
    return super.create(input, options) as Promise<Deposit>;
  }
  /** Update a Deposit. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Deposit> {
    return super.update(recordId, input, options) as Promise<Deposit>;
  }
  /** Void a Deposit. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Deposit> {
    return super.void(recordId, editSequence, options) as Promise<Deposit>;
  }
  /** Delete a Deposit. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Deposit> {
    return super.delete(recordId, editSequence, options) as Promise<Deposit>;
  }
}
