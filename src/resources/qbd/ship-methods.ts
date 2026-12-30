import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop ship methods record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface ShipMethod extends QbdRecord {
  name?: string;
}

export class ShipMethods extends RecordResource<ShipMethod> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "ship-methods");
  }

  /** List ship-methods on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<ShipMethod>> {
    return super.list(params, options) as Promise<CursorPage<ShipMethod>>;
  }
  /** Get one ShipMethod by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<ShipMethod> {
    return super.retrieve(recordId, options) as Promise<ShipMethod>;
  }
  /** Create a ShipMethod. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<ShipMethod> {
    return super.create(input, options) as Promise<ShipMethod>;
  }
  /** Update a ShipMethod. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<ShipMethod> {
    return super.update(recordId, input, options) as Promise<ShipMethod>;
  }
  /** Delete a ShipMethod. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<ShipMethod> {
    return super.delete(recordId, editSequence, options) as Promise<ShipMethod>;
  }
}
