import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop payment methods record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface PaymentMethod extends QbdRecord {
  name?: string;
}

export class PaymentMethods extends RecordResource<PaymentMethod> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "payment-methods");
  }

  /** List payment-methods on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<PaymentMethod>> {
    return super.list(params, options) as Promise<CursorPage<PaymentMethod>>;
  }
  /** Get one PaymentMethod by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<PaymentMethod> {
    return super.retrieve(recordId, options) as Promise<PaymentMethod>;
  }
  /** Create a PaymentMethod. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<PaymentMethod> {
    return super.create(input, options) as Promise<PaymentMethod>;
  }
  /** Update a PaymentMethod. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<PaymentMethod> {
    return super.update(recordId, input, options) as Promise<PaymentMethod>;
  }
  /** Delete a PaymentMethod. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<PaymentMethod> {
    return super.delete(recordId, editSequence, options) as Promise<PaymentMethod>;
  }
}
