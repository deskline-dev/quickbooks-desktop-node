import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop classes record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Class extends QbdRecord {
  name?: string;
}

export class Classes extends RecordResource<Class> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "classes");
  }

  /** List classes on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Class>> {
    return super.list(params, options) as Promise<CursorPage<Class>>;
  }
  /** Get one Class by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Class> {
    return super.retrieve(recordId, options) as Promise<Class>;
  }
  /** Create a Class. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Class> {
    return super.create(input, options) as Promise<Class>;
  }
  /** Update a Class. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Class> {
    return super.update(recordId, input, options) as Promise<Class>;
  }
  /** Delete a Class. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Class> {
    return super.delete(recordId, editSequence, options) as Promise<Class>;
  }
}
