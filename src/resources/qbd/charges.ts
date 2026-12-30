import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop charges record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Charge extends QbdRecord {
  name?: string;
}

export class Charges extends RecordResource<Charge> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "charges");
  }

  /** List charges on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Charge>> {
    return super.list(params, options) as Promise<CursorPage<Charge>>;
  }
  /** Get one Charge by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Charge> {
    return super.retrieve(recordId, options) as Promise<Charge>;
  }
  /** Create a Charge. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Charge> {
    return super.create(input, options) as Promise<Charge>;
  }
  /** Update a Charge. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Charge> {
    return super.update(recordId, input, options) as Promise<Charge>;
  }
  /** Void a Charge. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<Charge> {
    return super.void(recordId, editSequence, options) as Promise<Charge>;
  }
  /** Delete a Charge. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Charge> {
    return super.delete(recordId, editSequence, options) as Promise<Charge>;
  }
}
