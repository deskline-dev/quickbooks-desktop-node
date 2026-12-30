import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop terms record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Term extends QbdRecord {
  name?: string;
}

export class Terms extends RecordResource<Term> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "terms");
  }

  /** List terms on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Term>> {
    return super.list(params, options) as Promise<CursorPage<Term>>;
  }
  /** Get one Term by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Term> {
    return super.retrieve(recordId, options) as Promise<Term>;
  }
  /** Create a Term. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Term> {
    return super.create(input, options) as Promise<Term>;
  }
  /** Update a Term. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Term> {
    return super.update(recordId, input, options) as Promise<Term>;
  }
  /** Delete a Term. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Term> {
    return super.delete(recordId, editSequence, options) as Promise<Term>;
  }
}
