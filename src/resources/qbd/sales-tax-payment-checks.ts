import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop sales tax payment checks record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SalesTaxPaymentCheck extends QbdRecord {
  name?: string;
}

export class SalesTaxPaymentChecks extends RecordResource<SalesTaxPaymentCheck> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "sales-tax-payment-checks");
  }

  /** List sales-tax-payment-checks on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SalesTaxPaymentCheck>> {
    return super.list(params, options) as Promise<CursorPage<SalesTaxPaymentCheck>>;
  }
  /** Get one SalesTaxPaymentCheck by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SalesTaxPaymentCheck> {
    return super.retrieve(recordId, options) as Promise<SalesTaxPaymentCheck>;
  }
  /** Create a SalesTaxPaymentCheck. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<SalesTaxPaymentCheck> {
    return super.create(input, options) as Promise<SalesTaxPaymentCheck>;
  }
  /** Update a SalesTaxPaymentCheck. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<SalesTaxPaymentCheck> {
    return super.update(recordId, input, options) as Promise<SalesTaxPaymentCheck>;
  }
  /** Void a SalesTaxPaymentCheck. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesTaxPaymentCheck> {
    return super.void(recordId, editSequence, options) as Promise<SalesTaxPaymentCheck>;
  }
  /** Delete a SalesTaxPaymentCheck. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesTaxPaymentCheck> {
    return super.delete(recordId, editSequence, options) as Promise<SalesTaxPaymentCheck>;
  }
}
