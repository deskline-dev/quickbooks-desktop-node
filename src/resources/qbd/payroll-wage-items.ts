import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop payroll wage items record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface PayrollWageItem extends QbdRecord {
  name?: string;
}

export class PayrollWageItems extends RecordResource<PayrollWageItem> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "payroll-wage-items");
  }

  /** List payroll-wage-items on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<PayrollWageItem>> {
    return super.list(params, options) as Promise<CursorPage<PayrollWageItem>>;
  }
  /** Get one PayrollWageItem by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<PayrollWageItem> {
    return super.retrieve(recordId, options) as Promise<PayrollWageItem>;
  }
  /** Create a PayrollWageItem. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<PayrollWageItem> {
    return super.create(input, options) as Promise<PayrollWageItem>;
  }
  /** Update a PayrollWageItem. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<PayrollWageItem> {
    return super.update(recordId, input, options) as Promise<PayrollWageItem>;
  }
  /** Delete a PayrollWageItem. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<PayrollWageItem> {
    return super.delete(recordId, editSequence, options) as Promise<PayrollWageItem>;
  }
}
