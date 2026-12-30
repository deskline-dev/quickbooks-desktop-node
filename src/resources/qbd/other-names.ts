import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop other names record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface OtherName extends QbdRecord {
  name?: string;
}

export class OtherNames extends RecordResource<OtherName> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "other-names");
  }

  /** List other-names on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<OtherName>> {
    return super.list(params, options) as Promise<CursorPage<OtherName>>;
  }
  /** Get one OtherName by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<OtherName> {
    return super.retrieve(recordId, options) as Promise<OtherName>;
  }
  /** Create a OtherName. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<OtherName> {
    return super.create(input, options) as Promise<OtherName>;
  }
  /** Update a OtherName. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<OtherName> {
    return super.update(recordId, input, options) as Promise<OtherName>;
  }
  /** Delete a OtherName. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<OtherName> {
    return super.delete(recordId, editSequence, options) as Promise<OtherName>;
  }
}
