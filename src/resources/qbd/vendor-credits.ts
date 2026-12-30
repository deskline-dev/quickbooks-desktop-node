import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop vendor credits record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface VendorCredit extends QbdRecord {
  name?: string;
}

export class VendorCredits extends RecordResource<VendorCredit> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "vendor-credits");
  }

  /** List vendor-credits on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<VendorCredit>> {
    return super.list(params, options) as Promise<CursorPage<VendorCredit>>;
  }
  /** Get one VendorCredit by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<VendorCredit> {
    return super.retrieve(recordId, options) as Promise<VendorCredit>;
  }
  /** Create a VendorCredit. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<VendorCredit> {
    return super.create(input, options) as Promise<VendorCredit>;
  }
  /** Update a VendorCredit. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<VendorCredit> {
    return super.update(recordId, input, options) as Promise<VendorCredit>;
  }
  /** Void a VendorCredit. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<VendorCredit> {
    return super.void(recordId, editSequence, options) as Promise<VendorCredit>;
  }
  /** Delete a VendorCredit. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<VendorCredit> {
    return super.delete(recordId, editSequence, options) as Promise<VendorCredit>;
  }
}
