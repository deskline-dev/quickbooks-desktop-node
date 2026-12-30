import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop journal entries record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface JournalEntry extends QbdRecord {
  name?: string;
}

export class JournalEntries extends RecordResource<JournalEntry> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "journal-entries");
  }

  /** List journal-entries on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<JournalEntry>> {
    return super.list(params, options) as Promise<CursorPage<JournalEntry>>;
  }
  /** Get one JournalEntry by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<JournalEntry> {
    return super.retrieve(recordId, options) as Promise<JournalEntry>;
  }
  /** Create a JournalEntry. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<JournalEntry> {
    return super.create(input, options) as Promise<JournalEntry>;
  }
  /** Update a JournalEntry. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<JournalEntry> {
    return super.update(recordId, input, options) as Promise<JournalEntry>;
  }
  /** Void a JournalEntry. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<JournalEntry> {
    return super.void(recordId, editSequence, options) as Promise<JournalEntry>;
  }
  /** Delete a JournalEntry. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<JournalEntry> {
    return super.delete(recordId, editSequence, options) as Promise<JournalEntry>;
  }
}
