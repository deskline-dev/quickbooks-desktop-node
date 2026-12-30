import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop employees record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Employee extends QbdRecord {
  name?: string;
}

export class Employees extends RecordResource<Employee> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "employees");
  }

  /** List employees on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Employee>> {
    return super.list(params, options) as Promise<CursorPage<Employee>>;
  }
  /** Get one Employee by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Employee> {
    return super.retrieve(recordId, options) as Promise<Employee>;
  }
  /** Create a Employee. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Employee> {
    return super.create(input, options) as Promise<Employee>;
  }
  /** Update a Employee. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Employee> {
    return super.update(recordId, input, options) as Promise<Employee>;
  }
  /** Delete a Employee. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Employee> {
    return super.delete(recordId, editSequence, options) as Promise<Employee>;
  }
}
