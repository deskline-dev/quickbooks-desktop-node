import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop vehicles record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Vehicle extends QbdRecord {
  name?: string;
}

export class Vehicles extends RecordResource<Vehicle> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "vehicles");
  }

  /** List vehicles on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Vehicle>> {
    return super.list(params, options) as Promise<CursorPage<Vehicle>>;
  }
  /** Get one Vehicle by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Vehicle> {
    return super.retrieve(recordId, options) as Promise<Vehicle>;
  }
  /** Create a Vehicle. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Vehicle> {
    return super.create(input, options) as Promise<Vehicle>;
  }
  /** Update a Vehicle. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Vehicle> {
    return super.update(recordId, input, options) as Promise<Vehicle>;
  }
  /** Delete a Vehicle. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Vehicle> {
    return super.delete(recordId, editSequence, options) as Promise<Vehicle>;
  }
}
