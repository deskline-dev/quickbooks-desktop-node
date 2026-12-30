import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop deleted transactions record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface DeletedTransaction extends QbdRecord {
  name?: string;
}

export class DeletedTransactions extends RecordResource<DeletedTransaction> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "deleted-transactions");
  }

  /** List deleted-transactions on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<DeletedTransaction>> {
    return super.list(params, options) as Promise<CursorPage<DeletedTransaction>>;
  }
  /** Get one DeletedTransaction by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<DeletedTransaction> {
    return super.retrieve(recordId, options) as Promise<DeletedTransaction>;
  }
}
