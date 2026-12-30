import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop credit card credits record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface CreditCardCredit extends QbdRecord {
  name?: string;
}

export class CreditCardCredits extends RecordResource<CreditCardCredit> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "credit-card-credits");
  }

  /** List credit-card-credits on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<CreditCardCredit>> {
    return super.list(params, options) as Promise<CursorPage<CreditCardCredit>>;
  }
  /** Get one CreditCardCredit by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<CreditCardCredit> {
    return super.retrieve(recordId, options) as Promise<CreditCardCredit>;
  }
  /** Create a CreditCardCredit. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<CreditCardCredit> {
    return super.create(input, options) as Promise<CreditCardCredit>;
  }
  /** Update a CreditCardCredit. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<CreditCardCredit> {
    return super.update(recordId, input, options) as Promise<CreditCardCredit>;
  }
  /** Void a CreditCardCredit. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditCardCredit> {
    return super.void(recordId, editSequence, options) as Promise<CreditCardCredit>;
  }
  /** Delete a CreditCardCredit. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditCardCredit> {
    return super.delete(recordId, editSequence, options) as Promise<CreditCardCredit>;
  }
}
