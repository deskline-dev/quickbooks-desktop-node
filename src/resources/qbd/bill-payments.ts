import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop bill payments record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface BillPayment extends QbdRecord {
  name?: string;
}

export class BillPayments extends RecordResource<BillPayment> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "bill-payments");
  }

  /** List bill-payments on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<BillPayment>> {
    return super.list(params, options) as Promise<CursorPage<BillPayment>>;
  }
  /** Get one BillPayment by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<BillPayment> {
    return super.retrieve(recordId, options) as Promise<BillPayment>;
  }
  /** Create a BillPayment. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<BillPayment> {
    return super.create(input, options) as Promise<BillPayment>;
  }
  /** Update a BillPayment. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<BillPayment> {
    return super.update(recordId, input, options) as Promise<BillPayment>;
  }
  /** Void a BillPayment. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<BillPayment> {
    return super.void(recordId, editSequence, options) as Promise<BillPayment>;
  }
  /** Delete a BillPayment. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<BillPayment> {
    return super.delete(recordId, editSequence, options) as Promise<BillPayment>;
  }
}
