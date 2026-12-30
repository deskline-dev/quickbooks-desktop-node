import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop company record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Company extends QbdRecord {
  name?: string;
}

export class Company extends RecordResource<Company> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "company");
  }

  /** List company on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Company>> {
    return super.list(params, options) as Promise<CursorPage<Company>>;
  }
  /** Get one Company by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Company> {
    return super.retrieve(recordId, options) as Promise<Company>;
  }
}
