import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop accounts record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Account extends QbdRecord {
  name?: string;
}

export class Accounts extends RecordResource<Account> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "accounts");
  }

  /** List accounts on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Account>> {
    return super.list(params, options) as Promise<CursorPage<Account>>;
  }
  /** Get one Account by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Account> {
    return super.retrieve(recordId, options) as Promise<Account>;
  }
  /** Create a Account. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Account> {
    return super.create(input, options) as Promise<Account>;
  }
  /** Update a Account. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Account> {
    return super.update(recordId, input, options) as Promise<Account>;
  }
  /** Delete a Account. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Account> {
    return super.delete(recordId, editSequence, options) as Promise<Account>;
  }
}
