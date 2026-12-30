import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop bill payment credit cards record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface BillPaymentCreditCard extends QbdRecord {
  name?: string;
}

export class BillPaymentCreditCards extends RecordResource<BillPaymentCreditCard> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "bill-payment-credit-cards");
  }

  /** List bill-payment-credit-cards on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<BillPaymentCreditCard>> {
    return super.list(params, options) as Promise<CursorPage<BillPaymentCreditCard>>;
  }
  /** Get one BillPaymentCreditCard by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<BillPaymentCreditCard> {
    return super.retrieve(recordId, options) as Promise<BillPaymentCreditCard>;
  }
  /** Create a BillPaymentCreditCard. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<BillPaymentCreditCard> {
    return super.create(input, options) as Promise<BillPaymentCreditCard>;
  }
  /** Update a BillPaymentCreditCard. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<BillPaymentCreditCard> {
    return super.update(recordId, input, options) as Promise<BillPaymentCreditCard>;
  }
  /** Void a BillPaymentCreditCard. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<BillPaymentCreditCard> {
    return super.void(recordId, editSequence, options) as Promise<BillPaymentCreditCard>;
  }
  /** Delete a BillPaymentCreditCard. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<BillPaymentCreditCard> {
    return super.delete(recordId, editSequence, options) as Promise<BillPaymentCreditCard>;
  }
}
