import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop preferences record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Preferences extends QbdRecord {
  name?: string;
}

export class Preferences extends RecordResource<Preferences> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "preferences");
  }

  /** List preferences on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Preferences>> {
    return super.list(params, options) as Promise<CursorPage<Preferences>>;
  }
  /** Get one Preferences by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Preferences> {
    return super.retrieve(recordId, options) as Promise<Preferences>;
  }
}
