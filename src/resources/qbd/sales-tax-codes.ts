import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop sales tax codes record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SalesTaxCode extends QbdRecord {
  name?: string;
}

export class SalesTaxCodes extends RecordResource<SalesTaxCode> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "sales-tax-codes");
  }

  /** List sales-tax-codes on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SalesTaxCode>> {
    return super.list(params, options) as Promise<CursorPage<SalesTaxCode>>;
  }
  /** Get one SalesTaxCode by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SalesTaxCode> {
    return super.retrieve(recordId, options) as Promise<SalesTaxCode>;
  }
  /** Create a SalesTaxCode. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<SalesTaxCode> {
    return super.create(input, options) as Promise<SalesTaxCode>;
  }
  /** Update a SalesTaxCode. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<SalesTaxCode> {
    return super.update(recordId, input, options) as Promise<SalesTaxCode>;
  }
  /** Delete a SalesTaxCode. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesTaxCode> {
    return super.delete(recordId, editSequence, options) as Promise<SalesTaxCode>;
  }
}
