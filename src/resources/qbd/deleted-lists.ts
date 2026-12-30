import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop deleted lists record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface DeletedList extends QbdRecord {
  name?: string;
}

export class DeletedLists extends RecordResource<DeletedList> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "deleted-lists");
  }

  /** List deleted-lists on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<DeletedList>> {
    return super.list(params, options) as Promise<CursorPage<DeletedList>>;
  }
  /** Get one DeletedList by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<DeletedList> {
    return super.retrieve(recordId, options) as Promise<DeletedList>;
  }
}
