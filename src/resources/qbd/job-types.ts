import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop job types record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface JobType extends QbdRecord {
  name?: string;
}

export class JobTypes extends RecordResource<JobType> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "job-types");
  }

  /** List job-types on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<JobType>> {
    return super.list(params, options) as Promise<CursorPage<JobType>>;
  }
  /** Get one JobType by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<JobType> {
    return super.retrieve(recordId, options) as Promise<JobType>;
  }
  /** Create a JobType. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<JobType> {
    return super.create(input, options) as Promise<JobType>;
  }
  /** Update a JobType. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<JobType> {
    return super.update(recordId, input, options) as Promise<JobType>;
  }
  /** Delete a JobType. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<JobType> {
    return super.delete(recordId, editSequence, options) as Promise<JobType>;
  }
}
