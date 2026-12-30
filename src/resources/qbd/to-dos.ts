import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop to dos record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface ToDo extends QbdRecord {
  name?: string;
}

export class ToDos extends RecordResource<ToDo> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "to-dos");
  }

  /** List to-dos on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<ToDo>> {
    return super.list(params, options) as Promise<CursorPage<ToDo>>;
  }
  /** Get one ToDo by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<ToDo> {
    return super.retrieve(recordId, options) as Promise<ToDo>;
  }
  /** Create a ToDo. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<ToDo> {
    return super.create(input, options) as Promise<ToDo>;
  }
  /** Update a ToDo. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<ToDo> {
    return super.update(recordId, input, options) as Promise<ToDo>;
  }
  /** Delete a ToDo. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<ToDo> {
    return super.delete(recordId, editSequence, options) as Promise<ToDo>;
  }
}
