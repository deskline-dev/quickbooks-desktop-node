/**
 * One QuickBooks Desktop connection: one company file, reached in
 * real time through the Web Connector. Every record type is a
 * property here, so a bound connection cannot mix up company files.
 */
import type { RecordTransport } from "./records";
import { RecordResource, RECORD_TYPES, type RecordType } from "./records";
import type { RequestOptions } from "../../core/request";
import { Customers } from "./customers";
import { Items } from "./items";
import { Invoices } from "./invoices";
import { Payments } from "./payments";
import { Vendors } from "./vendors";
import { Bills } from "./bills";
import { BillPayments } from "./bill-payments";
import { Accounts } from "./accounts";
import { Classes } from "./classes";
import { Terms } from "./terms";
import { Estimates } from "./estimates";
import { SalesOrders } from "./sales-orders";
import { SalesReceipts } from "./sales-receipts";
import { CreditMemos } from "./credit-memos";
import { PurchaseOrders } from "./purchase-orders";
import { Employees } from "./employees";
import { CustomerTypes } from "./customer-types";
import { VendorTypes } from "./vendor-types";
import { JobTypes } from "./job-types";
import { SalesReps } from "./sales-reps";
import { SalesTaxCodes } from "./sales-tax-codes";
import { PaymentMethods } from "./payment-methods";
import { ShipMethods } from "./ship-methods";
import { Currencies } from "./currencies";
import { PriceLevels } from "./price-levels";
import { Checks } from "./checks";
import { Deposits } from "./deposits";
import { JournalEntries } from "./journal-entries";
import { Transfers } from "./transfers";
import { VendorCredits } from "./vendor-credits";
import { ItemReceipts } from "./item-receipts";
import { OtherNames } from "./other-names";
import { CustomerMessages } from "./customer-messages";
import { Vehicles } from "./vehicles";
import { DateDrivenTerms } from "./date-driven-terms";
import { CreditCardCharges } from "./credit-card-charges";
import { CreditCardCredits } from "./credit-card-credits";
import { Charges } from "./charges";
import { TimeTrackings } from "./time-trackings";
import { SalesTaxPaymentChecks } from "./sales-tax-payment-checks";
import { BillPaymentCreditCards } from "./bill-payment-credit-cards";
import { ArRefundCreditCards } from "./ar-refund-credit-cards";
import { VehicleMileages } from "./vehicle-mileages";
import { InventoryAdjustments } from "./inventory-adjustments";
import { BuildAssemblies } from "./build-assemblies";
import { InventoryTransfers } from "./inventory-transfers";
import { LiabilityAdjustments } from "./liability-adjustments";
import { YtdAdjustments } from "./ytd-adjustments";
import { BillingRates } from "./billing-rates";
import { PayrollWageItems } from "./payroll-wage-items";
import { PayrollNonWageItems } from "./payroll-non-wage-items";
import { InventorySites } from "./inventory-sites";
import { InventorySiteLocations } from "./inventory-site-locations";
import { UnitOfMeasureSets } from "./unit-of-measure-sets";
import { WorkersCompCodes } from "./workers-comp-codes";
import { ToDos } from "./to-dos";
import { Company } from "./company";
import { Host } from "./host";
import { Preferences } from "./preferences";
import { SpecialAccounts } from "./special-accounts";
import { ItemSites } from "./item-sites";
import { DeletedLists } from "./deleted-lists";
import { DeletedTransactions } from "./deleted-transactions";

export interface ReportList {
  data?: unknown[];
  [key: string]: unknown;
}

export class QbdConnection {
  readonly customers: Customers;
  readonly items: Items;
  readonly invoices: Invoices;
  readonly payments: Payments;
  readonly vendors: Vendors;
  readonly bills: Bills;
  readonly billPayments: BillPayments;
  readonly accounts: Accounts;
  readonly classes: Classes;
  readonly terms: Terms;
  readonly estimates: Estimates;
  readonly salesOrders: SalesOrders;
  readonly salesReceipts: SalesReceipts;
  readonly creditMemos: CreditMemos;
  readonly purchaseOrders: PurchaseOrders;
  readonly employees: Employees;
  readonly customerTypes: CustomerTypes;
  readonly vendorTypes: VendorTypes;
  readonly jobTypes: JobTypes;
  readonly salesReps: SalesReps;
  readonly salesTaxCodes: SalesTaxCodes;
  readonly paymentMethods: PaymentMethods;
  readonly shipMethods: ShipMethods;
  readonly currencies: Currencies;
  readonly priceLevels: PriceLevels;
  readonly checks: Checks;
  readonly deposits: Deposits;
  readonly journalEntries: JournalEntries;
  readonly transfers: Transfers;
  readonly vendorCredits: VendorCredits;
  readonly itemReceipts: ItemReceipts;
  readonly otherNames: OtherNames;
  readonly customerMessages: CustomerMessages;
  readonly vehicles: Vehicles;
  readonly dateDrivenTerms: DateDrivenTerms;
  readonly creditCardCharges: CreditCardCharges;
  readonly creditCardCredits: CreditCardCredits;
  readonly charges: Charges;
  readonly timeTrackings: TimeTrackings;
  readonly salesTaxPaymentChecks: SalesTaxPaymentChecks;
  readonly billPaymentCreditCards: BillPaymentCreditCards;
  readonly arRefundCreditCards: ArRefundCreditCards;
  readonly vehicleMileages: VehicleMileages;
  readonly inventoryAdjustments: InventoryAdjustments;
  readonly buildAssemblies: BuildAssemblies;
  readonly inventoryTransfers: InventoryTransfers;
  readonly liabilityAdjustments: LiabilityAdjustments;
  readonly ytdAdjustments: YtdAdjustments;
  readonly billingRates: BillingRates;
  readonly payrollWageItems: PayrollWageItems;
  readonly payrollNonWageItems: PayrollNonWageItems;
  readonly inventorySites: InventorySites;
  readonly inventorySiteLocations: InventorySiteLocations;
  readonly unitOfMeasureSets: UnitOfMeasureSets;
  readonly workersCompCodes: WorkersCompCodes;
  readonly toDos: ToDos;
  readonly company: Company;
  readonly host: Host;
  readonly preferences: Preferences;
  readonly specialAccounts: SpecialAccounts;
  readonly itemSites: ItemSites;
  readonly deletedLists: DeletedLists;
  readonly deletedTransactions: DeletedTransactions;
  readonly reports: Reports;
  readonly changes: Changes;

  constructor(
    private readonly transport: RecordTransport,
    readonly connectionId: string,
  ) {
    this.customers = new Customers(transport, connectionId);
    this.items = new Items(transport, connectionId);
    this.invoices = new Invoices(transport, connectionId);
    this.payments = new Payments(transport, connectionId);
    this.vendors = new Vendors(transport, connectionId);
    this.bills = new Bills(transport, connectionId);
    this.billPayments = new BillPayments(transport, connectionId);
    this.accounts = new Accounts(transport, connectionId);
    this.classes = new Classes(transport, connectionId);
    this.terms = new Terms(transport, connectionId);
    this.estimates = new Estimates(transport, connectionId);
    this.salesOrders = new SalesOrders(transport, connectionId);
    this.salesReceipts = new SalesReceipts(transport, connectionId);
    this.creditMemos = new CreditMemos(transport, connectionId);
    this.purchaseOrders = new PurchaseOrders(transport, connectionId);
    this.employees = new Employees(transport, connectionId);
    this.customerTypes = new CustomerTypes(transport, connectionId);
    this.vendorTypes = new VendorTypes(transport, connectionId);
    this.jobTypes = new JobTypes(transport, connectionId);
    this.salesReps = new SalesReps(transport, connectionId);
    this.salesTaxCodes = new SalesTaxCodes(transport, connectionId);
    this.paymentMethods = new PaymentMethods(transport, connectionId);
    this.shipMethods = new ShipMethods(transport, connectionId);
    this.currencies = new Currencies(transport, connectionId);
    this.priceLevels = new PriceLevels(transport, connectionId);
    this.checks = new Checks(transport, connectionId);
    this.deposits = new Deposits(transport, connectionId);
    this.journalEntries = new JournalEntries(transport, connectionId);
    this.transfers = new Transfers(transport, connectionId);
    this.vendorCredits = new VendorCredits(transport, connectionId);
    this.itemReceipts = new ItemReceipts(transport, connectionId);
    this.otherNames = new OtherNames(transport, connectionId);
    this.customerMessages = new CustomerMessages(transport, connectionId);
    this.vehicles = new Vehicles(transport, connectionId);
    this.dateDrivenTerms = new DateDrivenTerms(transport, connectionId);
    this.creditCardCharges = new CreditCardCharges(transport, connectionId);
    this.creditCardCredits = new CreditCardCredits(transport, connectionId);
    this.charges = new Charges(transport, connectionId);
    this.timeTrackings = new TimeTrackings(transport, connectionId);
    this.salesTaxPaymentChecks = new SalesTaxPaymentChecks(transport, connectionId);
    this.billPaymentCreditCards = new BillPaymentCreditCards(transport, connectionId);
    this.arRefundCreditCards = new ArRefundCreditCards(transport, connectionId);
    this.vehicleMileages = new VehicleMileages(transport, connectionId);
    this.inventoryAdjustments = new InventoryAdjustments(transport, connectionId);
    this.buildAssemblies = new BuildAssemblies(transport, connectionId);
    this.inventoryTransfers = new InventoryTransfers(transport, connectionId);
    this.liabilityAdjustments = new LiabilityAdjustments(transport, connectionId);
    this.ytdAdjustments = new YtdAdjustments(transport, connectionId);
    this.billingRates = new BillingRates(transport, connectionId);
    this.payrollWageItems = new PayrollWageItems(transport, connectionId);
    this.payrollNonWageItems = new PayrollNonWageItems(transport, connectionId);
    this.inventorySites = new InventorySites(transport, connectionId);
    this.inventorySiteLocations = new InventorySiteLocations(transport, connectionId);
    this.unitOfMeasureSets = new UnitOfMeasureSets(transport, connectionId);
    this.workersCompCodes = new WorkersCompCodes(transport, connectionId);
    this.toDos = new ToDos(transport, connectionId);
    this.company = new Company(transport, connectionId);
    this.host = new Host(transport, connectionId);
    this.preferences = new Preferences(transport, connectionId);
    this.specialAccounts = new SpecialAccounts(transport, connectionId);
    this.itemSites = new ItemSites(transport, connectionId);
    this.deletedLists = new DeletedLists(transport, connectionId);
    this.deletedTransactions = new DeletedTransactions(transport, connectionId);
    this.reports = new Reports(transport, connectionId);
    this.changes = new Changes(transport, connectionId);
  }

  /** Generic access to any record type by its API name. */
  records<T extends import("./records").QbdRecord = import("./records").QbdRecord>(
    recordType: RecordType,
  ): RecordResource<T> {
    return new RecordResource<T>(this.transport, this.connectionId, recordType);
  }

  /**
   * Run up to 25 operations against this connection, in order.
   * Batches are not atomic and do not roll back; each operation
   * returns its own result. `preview: true` dry-runs every write.
   */
  batch(
    operations: Record<string, unknown>[],
    options?: RequestOptions & { preview?: boolean },
  ): Promise<unknown> {
    const body: Record<string, unknown> = { operations };
    if (options?.preview) body.preview = true;
    return this.transport.request(
      "POST",
      `/v1/connections/${encodeURIComponent(this.connectionId)}/batch`,
      body,
      options,
    );
  }

  /**
   * Raw qbXML passthrough, as an XML string or a JSON tree. Read keys
   * run query qbXML only; non-query passthrough is never retried
   * automatically, so a write cannot run twice.
   */
  rawQbxml(
    input: { qbxml?: string; json?: Record<string, unknown>; responseFormat?: string },
    options?: RequestOptions,
  ): Promise<unknown> {
    return this.transport.request(
      "POST",
      `/v1/connections/${encodeURIComponent(this.connectionId)}/raw-qbxml`,
      input,
      options,
    );
  }

  /** Company information for this connection. */
  getCompany(options?: RequestOptions): Promise<unknown> {
    return this.transport.request(
      "GET",
      `/v1/connections/${encodeURIComponent(this.connectionId)}/company`,
      undefined,
      options,
    );
  }

  /** Connection status. */
  getStatus(options?: RequestOptions): Promise<unknown> {
    return this.transport.request(
      "GET",
      `/v1/connections/${encodeURIComponent(this.connectionId)}/status`,
      undefined,
      options,
    );
  }
}

export class Reports {
  constructor(
    private readonly transport: RecordTransport,
    private readonly connectionId: string,
  ) {}

  private base(): string {
    return `/v1/connections/${encodeURIComponent(this.connectionId)}/reports`;
  }

  /** List the 90 available report types. */
  list(options?: RequestOptions): Promise<ReportList> {
    return this.transport.request<ReportList>("GET", this.base(), undefined, options);
  }

  /** Run one report by its API name, for example `profit-and-loss`. */
  retrieve(
    reportType: string,
    params: Record<string, string | number | undefined> = {},
    options?: RequestOptions,
  ): Promise<unknown> {
    const query = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined) query.set(k, String(v));
    }
    const qs = query.toString();
    return this.transport.request(
      "GET",
      `${this.base()}/${encodeURIComponent(reportType)}${qs ? `?${qs}` : ""}`,
      undefined,
      options,
    );
  }
}

/** The opt-in per-connection change feed (90 day retention). */
export class Changes {
  constructor(
    private readonly transport: RecordTransport,
    private readonly connectionId: string,
  ) {}

  list(
    params: { limit?: number; cursor?: string } = {},
    options?: RequestOptions,
  ): Promise<unknown> {
    const query = new URLSearchParams();
    if (params.limit !== undefined) query.set("limit", String(params.limit));
    if (params.cursor) query.set("cursor", params.cursor);
    const qs = query.toString();
    return this.transport.request(
      "GET",
      `/v1/connections/${encodeURIComponent(this.connectionId)}/changes${qs ? `?${qs}` : ""}`,
      undefined,
      options,
    );
  }
}

