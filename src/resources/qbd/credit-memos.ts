import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop credit memos record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface CreditMemo extends QbdRecord {
  name?: string;
}

export class CreditMemos extends RecordResource<CreditMemo> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "credit-memos");
  }

  /** List credit-memos on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<CreditMemo>> {
    return super.list(params, options) as Promise<CursorPage<CreditMemo>>;
  }
  /** Get one CreditMemo by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<CreditMemo> {
    return super.retrieve(recordId, options) as Promise<CreditMemo>;
  }
  /** Create a CreditMemo. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<CreditMemo> {
    return super.create(input, options) as Promise<CreditMemo>;
  }
  /** Update a CreditMemo. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<CreditMemo> {
    return super.update(recordId, input, options) as Promise<CreditMemo>;
  }
  /** Void a CreditMemo. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditMemo> {
    return super.void(recordId, editSequence, options) as Promise<CreditMemo>;
  }
  /** Delete a CreditMemo. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<CreditMemo> {
    return super.delete(recordId, editSequence, options) as Promise<CreditMemo>;
  }
}
