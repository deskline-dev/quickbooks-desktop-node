import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop build assemblies record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface BuildAssembly extends QbdRecord {
  name?: string;
}

export class BuildAssemblies extends RecordResource<BuildAssembly> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "build-assemblies");
  }

  /** List build-assemblies on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<BuildAssembly>> {
    return super.list(params, options) as Promise<CursorPage<BuildAssembly>>;
  }
  /** Get one BuildAssembly by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<BuildAssembly> {
    return super.retrieve(recordId, options) as Promise<BuildAssembly>;
  }
  /** Create a BuildAssembly. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<BuildAssembly> {
    return super.create(input, options) as Promise<BuildAssembly>;
  }
  /** Delete a BuildAssembly. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<BuildAssembly> {
    return super.delete(recordId, editSequence, options) as Promise<BuildAssembly>;
  }
}
