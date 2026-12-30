import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop vendors record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Vendor extends QbdRecord {
  name?: string;
}

export class Vendors extends RecordResource<Vendor> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "vendors");
  }

  /** List vendors on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Vendor>> {
    return super.list(params, options) as Promise<CursorPage<Vendor>>;
  }
  /** Get one Vendor by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Vendor> {
    return super.retrieve(recordId, options) as Promise<Vendor>;
  }
  /** Create a Vendor. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Vendor> {
    return super.create(input, options) as Promise<Vendor>;
  }
  /** Update a Vendor. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Vendor> {
    return super.update(recordId, input, options) as Promise<Vendor>;
  }
  /** Delete a Vendor. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Vendor> {
    return super.delete(recordId, editSequence, options) as Promise<Vendor>;
  }
}
