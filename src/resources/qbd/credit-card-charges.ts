import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop credit card charges record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface CreditCardCharge extends QbdRecord {
  name?: string;
}

export class CreditCardCharges extends RecordResource<CreditCardCharge> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "credit-card-charges");
  }

  /** List credit-card-charges on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<CreditCardCharge>> {
    return super.list(params, options) as Promise<CursorPage<CreditCardCharge>>;
  }
  /** Get one CreditCardCharge by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<CreditCardCharge> {
    return super.retrieve(recordId, options) as Promise<CreditCardCharge>;
  }
  /** Create a CreditCardCharge. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<CreditCardCharge> {
    return super.create(input, options) as Promise<CreditCardCharge>;
  }
  /** Update a CreditCardCharge. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<CreditCardCharge> {
    return super.update(recordId, input, options) as Promise<CreditCardCharge>;
  }
  /** Void a CreditCardCharge. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditCardCharge> {
    return super.void(recordId, editSequence, options) as Promise<CreditCardCharge>;
  }
  /** Delete a CreditCardCharge. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditCardCharge> {
    return super.delete(recordId, editSequence, options) as Promise<CreditCardCharge>;
  }
}
