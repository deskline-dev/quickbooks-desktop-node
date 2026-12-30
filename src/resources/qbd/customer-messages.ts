import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop customer messages record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface CustomerMessage extends QbdRecord {
  name?: string;
}

export class CustomerMessages extends RecordResource<CustomerMessage> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "customer-messages");
  }

  /** List customer-messages on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<CustomerMessage>> {
    return super.list(params, options) as Promise<CursorPage<CustomerMessage>>;
  }
  /** Get one CustomerMessage by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<CustomerMessage> {
    return super.retrieve(recordId, options) as Promise<CustomerMessage>;
  }
  /** Create a CustomerMessage. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<CustomerMessage> {
    return super.create(input, options) as Promise<CustomerMessage>;
  }
  /** Update a CustomerMessage. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<CustomerMessage> {
    return super.update(recordId, input, options) as Promise<CustomerMessage>;
  }
  /** Delete a CustomerMessage. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<CustomerMessage> {
    return super.delete(recordId, editSequence, options) as Promise<CustomerMessage>;
  }
}
