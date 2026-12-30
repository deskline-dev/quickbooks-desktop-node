import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop items record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Item extends QbdRecord {
  name?: string;
}

export class Items extends RecordResource<Item> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "items");
  }

  /** List items on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Item>> {
    return super.list(params, options) as Promise<CursorPage<Item>>;
  }
  /** Get one Item by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Item> {
    return super.retrieve(recordId, options) as Promise<Item>;
  }
  /** Create a Item. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Item> {
    return super.create(input, options) as Promise<Item>;
  }
  /** Update a Item. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Item> {
    return super.update(recordId, input, options) as Promise<Item>;
  }
  /** Delete a Item. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Item> {
    return super.delete(recordId, editSequence, options) as Promise<Item>;
  }
}
