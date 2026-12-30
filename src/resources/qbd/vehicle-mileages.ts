import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop vehicle mileages record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface VehicleMileage extends QbdRecord {
  name?: string;
}

export class VehicleMileages extends RecordResource<VehicleMileage> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "vehicle-mileages");
  }

  /** List vehicle-mileages on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<VehicleMileage>> {
    return super.list(params, options) as Promise<CursorPage<VehicleMileage>>;
  }
  /** Get one VehicleMileage by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<VehicleMileage> {
    return super.retrieve(recordId, options) as Promise<VehicleMileage>;
  }
  /** Create a VehicleMileage. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<VehicleMileage> {
    return super.create(input, options) as Promise<VehicleMileage>;
  }
  /** Update a VehicleMileage. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<VehicleMileage> {
    return super.update(recordId, input, options) as Promise<VehicleMileage>;
  }
  /** Delete a VehicleMileage. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<VehicleMileage> {
    return super.delete(recordId, editSequence, options) as Promise<VehicleMileage>;
  }
}
