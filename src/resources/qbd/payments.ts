import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop payments record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Payment extends QbdRecord {
  name?: string;
}

export class Payments extends RecordResource<Payment> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "payments");
  }

  /** List payments on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Payment>> {
    return super.list(params, options) as Promise<CursorPage<Payment>>;
  }
  /** Get one Payment by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Payment> {
    return super.retrieve(recordId, options) as Promise<Payment>;
  }
  /** Create a Payment. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Payment> {
    return super.create(input, options) as Promise<Payment>;
  }
  /** Update a Payment. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Payment> {
    return super.update(recordId, input, options) as Promise<Payment>;
  }
  /** Void a Payment. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Payment> {
    return super.void(recordId, editSequence, options) as Promise<Payment>;
  }
  /** Delete a Payment. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Payment> {
    return super.delete(recordId, editSequence, options) as Promise<Payment>;
  }
}
