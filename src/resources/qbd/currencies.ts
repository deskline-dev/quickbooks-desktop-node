import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop currencies record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Currency extends QbdRecord {
  name?: string;
}

export class Currencies extends RecordResource<Currency> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "currencies");
  }

  /** List currencies on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Currency>> {
    return super.list(params, options) as Promise<CursorPage<Currency>>;
  }
  /** Get one Currency by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Currency> {
    return super.retrieve(recordId, options) as Promise<Currency>;
  }
  /** Create a Currency. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Currency> {
    return super.create(input, options) as Promise<Currency>;
  }
  /** Update a Currency. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Currency> {
    return super.update(recordId, input, options) as Promise<Currency>;
  }
  /** Delete a Currency. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Currency> {
    return super.delete(recordId, editSequence, options) as Promise<Currency>;
  }
}
