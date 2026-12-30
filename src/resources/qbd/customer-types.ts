import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop customer types record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface CustomerType extends QbdRecord {
  name?: string;
}

export class CustomerTypes extends RecordResource<CustomerType> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "customer-types");
  }

  /** List customer-types on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<CustomerType>> {
    return super.list(params, options) as Promise<CursorPage<CustomerType>>;
  }
  /** Get one CustomerType by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<CustomerType> {
    return super.retrieve(recordId, options) as Promise<CustomerType>;
  }
  /** Create a CustomerType. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<CustomerType> {
    return super.create(input, options) as Promise<CustomerType>;
  }
  /** Update a CustomerType. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<CustomerType> {
    return super.update(recordId, input, options) as Promise<CustomerType>;
  }
  /** Delete a CustomerType. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<CustomerType> {
    return super.delete(recordId, editSequence, options) as Promise<CustomerType>;
  }
}
