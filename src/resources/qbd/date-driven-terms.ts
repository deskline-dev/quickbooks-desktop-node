import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop date driven terms record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface DateDrivenTerm extends QbdRecord {
  name?: string;
}

export class DateDrivenTerms extends RecordResource<DateDrivenTerm> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "date-driven-terms");
  }

  /** List date-driven-terms on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<DateDrivenTerm>> {
    return super.list(params, options) as Promise<CursorPage<DateDrivenTerm>>;
  }
  /** Get one DateDrivenTerm by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<DateDrivenTerm> {
    return super.retrieve(recordId, options) as Promise<DateDrivenTerm>;
  }
  /** Create a DateDrivenTerm. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<DateDrivenTerm> {
    return super.create(input, options) as Promise<DateDrivenTerm>;
  }
  /** Update a DateDrivenTerm. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<DateDrivenTerm> {
    return super.update(recordId, input, options) as Promise<DateDrivenTerm>;
  }
  /** Delete a DateDrivenTerm. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<DateDrivenTerm> {
    return super.delete(recordId, editSequence, options) as Promise<DateDrivenTerm>;
  }
}
