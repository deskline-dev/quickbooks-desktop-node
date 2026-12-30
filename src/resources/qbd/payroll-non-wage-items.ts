import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop payroll non wage items record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface PayrollNonWageItem extends QbdRecord {
  name?: string;
}

export class PayrollNonWageItems extends RecordResource<PayrollNonWageItem> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "payroll-non-wage-items");
  }

  /** List payroll-non-wage-items on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<PayrollNonWageItem>> {
    return super.list(params, options) as Promise<CursorPage<PayrollNonWageItem>>;
  }
  /** Get one PayrollNonWageItem by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<PayrollNonWageItem> {
    return super.retrieve(recordId, options) as Promise<PayrollNonWageItem>;
  }
  /** Create a PayrollNonWageItem. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<PayrollNonWageItem> {
    return super.create(input, options) as Promise<PayrollNonWageItem>;
  }
  /** Update a PayrollNonWageItem. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<PayrollNonWageItem> {
    return super.update(recordId, input, options) as Promise<PayrollNonWageItem>;
  }
  /** Delete a PayrollNonWageItem. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<PayrollNonWageItem> {
    return super.delete(recordId, editSequence, options) as Promise<PayrollNonWageItem>;
  }
}
