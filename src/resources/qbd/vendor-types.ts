import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop vendor types record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface VendorType extends QbdRecord {
  name?: string;
}

export class VendorTypes extends RecordResource<VendorType> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "vendor-types");
  }

  /** List vendor-types on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<VendorType>> {
    return super.list(params, options) as Promise<CursorPage<VendorType>>;
  }
  /** Get one VendorType by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<VendorType> {
    return super.retrieve(recordId, options) as Promise<VendorType>;
  }
  /** Create a VendorType. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<VendorType> {
    return super.create(input, options) as Promise<VendorType>;
  }
  /** Update a VendorType. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<VendorType> {
    return super.update(recordId, input, options) as Promise<VendorType>;
  }
  /** Delete a VendorType. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<VendorType> {
    return super.delete(recordId, editSequence, options) as Promise<VendorType>;
  }
}
