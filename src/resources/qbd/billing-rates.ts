import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop billing rates record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface BillingRate extends QbdRecord {
  name?: string;
}

export class BillingRates extends RecordResource<BillingRate> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "billing-rates");
  }

  /** List billing-rates on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<BillingRate>> {
    return super.list(params, options) as Promise<CursorPage<BillingRate>>;
  }
  /** Get one BillingRate by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<BillingRate> {
    return super.retrieve(recordId, options) as Promise<BillingRate>;
  }
  /** Create a BillingRate. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<BillingRate> {
    return super.create(input, options) as Promise<BillingRate>;
  }
  /** Update a BillingRate. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<BillingRate> {
    return super.update(recordId, input, options) as Promise<BillingRate>;
  }
  /** Delete a BillingRate. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<BillingRate> {
    return super.delete(recordId, editSequence, options) as Promise<BillingRate>;
  }
}
