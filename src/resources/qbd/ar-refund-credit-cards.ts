import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop ar refund credit cards record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface ArRefundCreditCard extends QbdRecord {
  name?: string;
}

export class ArRefundCreditCards extends RecordResource<ArRefundCreditCard> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "ar-refund-credit-cards");
  }

  /** List ar-refund-credit-cards on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<ArRefundCreditCard>> {
    return super.list(params, options) as Promise<CursorPage<ArRefundCreditCard>>;
  }
  /** Get one ArRefundCreditCard by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<ArRefundCreditCard> {
    return super.retrieve(recordId, options) as Promise<ArRefundCreditCard>;
  }
  /** Create a ArRefundCreditCard. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<ArRefundCreditCard> {
    return super.create(input, options) as Promise<ArRefundCreditCard>;
  }
  /** Update a ArRefundCreditCard. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<ArRefundCreditCard> {
    return super.update(recordId, input, options) as Promise<ArRefundCreditCard>;
  }
  /** Void a ArRefundCreditCard. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<ArRefundCreditCard> {
    return super.void(recordId, editSequence, options) as Promise<ArRefundCreditCard>;
  }
  /** Delete a ArRefundCreditCard. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<ArRefundCreditCard> {
    return super.delete(recordId, editSequence, options) as Promise<ArRefundCreditCard>;
  }
}
