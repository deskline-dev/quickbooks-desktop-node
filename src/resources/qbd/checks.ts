import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop checks record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Check extends QbdRecord {
  name?: string;
}

export class Checks extends RecordResource<Check> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "checks");
  }

  /** List checks on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Check>> {
    return super.list(params, options) as Promise<CursorPage<Check>>;
  }
  /** Get one Check by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Check> {
    return super.retrieve(recordId, options) as Promise<Check>;
  }
  /** Create a Check. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Check> {
    return super.create(input, options) as Promise<Check>;
  }
  /** Update a Check. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Check> {
    return super.update(recordId, input, options) as Promise<Check>;
  }
  /** Void a Check. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Check> {
    return super.void(recordId, editSequence, options) as Promise<Check>;
  }
  /** Delete a Check. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Check> {
    return super.delete(recordId, editSequence, options) as Promise<Check>;
  }
}
