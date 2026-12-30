import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop special accounts record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SpecialAccount extends QbdRecord {
  name?: string;
}

export class SpecialAccounts extends RecordResource<SpecialAccount> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "special-accounts");
  }

  /** List special-accounts on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SpecialAccount>> {
    return super.list(params, options) as Promise<CursorPage<SpecialAccount>>;
  }
  /** Get one SpecialAccount by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SpecialAccount> {
    return super.retrieve(recordId, options) as Promise<SpecialAccount>;
  }
}
