import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop customers record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Customer extends QbdRecord {
  name?: string;
}

export class Customers extends RecordResource<Customer> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "customers");
  }

  /** List customers on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Customer>> {
    return super.list(params, options) as Promise<CursorPage<Customer>>;
  }
  /** Get one Customer by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Customer> {
    return super.retrieve(recordId, options) as Promise<Customer>;
  }
  /** Create a Customer. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Customer> {
    return super.create(input, options) as Promise<Customer>;
  }
  /** Update a Customer. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Customer> {
    return super.update(recordId, input, options) as Promise<Customer>;
  }
  /** Delete a Customer. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Customer> {
    return super.delete(recordId, editSequence, options) as Promise<Customer>;
  }
}
