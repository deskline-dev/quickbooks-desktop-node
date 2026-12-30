"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");
const { createMcpServer, getRecordTypes, FALLBACK_RECORD_TYPES } = require("../src/index");

function fakeTransport() {
  const calls = [];
  return {
    calls,
    async listRecords(args) {
      calls.push(["listRecords", args]);
      return { data: [{ id: "1", name: "Acme" }], nextCursor: null };
    },
    async getRecord(args) {
      calls.push(["getRecord", args]);
      return { id: args.recordId, name: "Acme" };
    },
    async createRecord(args) {
      calls.push(["createRecord", args]);
      return { id: "new" };
    },
    async updateRecord(args) {
      return { id: args.recordId };
    },
    async voidRecord(args) {
      return { id: args.recordId, voided: true };
    },
    async deleteRecord(args) {
      return { id: args.recordId, deleted: true };
    },
    async listReports() {
      return { data: [{ name: "profit-and-loss" }] };
    },
    async getReport(args) {
      return { report: args.reportType };
    },
    async getCompany() {
      return { name: "Acme Co" };
    },
    async getStatus() {
      return { connected: true };
    },
  };
}

test("initialize answers with server info and protocol version", async () => {
  const server = createMcpServer({ transport: fakeTransport() });
  const res = await server.handleMessage({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
  assert.equal(res.result.serverInfo.name, "deskline-quickbooks-desktop-mcp");
  assert.equal(res.result.serverInfo.version, "0.1.0");
  assert.ok(res.result.protocolVersion);
  assert.ok(res.result.capabilities.tools);
});

test("notifications get no response", async () => {
  const server = createMcpServer({ transport: fakeTransport() });
  const res = await server.handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" });
  assert.equal(res, null);
});

test("tools/list covers all 63 record types and the report tools", async () => {
  const server = createMcpServer({ transport: fakeTransport() });
  const res = await server.handleMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  const names = res.result.tools.map((tool) => tool.name);
  for (const expected of [
    "qbd_list_records",
    "qbd_get_record",
    "qbd_create_record",
    "qbd_update_record",
    "qbd_void_record",
    "qbd_delete_record",
    "qbd_list_reports",
    "qbd_get_report",
    "qbd_get_company",
    "qbd_connection_status",
  ]) {
    assert.ok(names.includes(expected), `missing tool ${expected}`);
  }
  const listTool = res.result.tools.find((tool) => tool.name === "qbd_list_records");
  assert.equal(listTool.inputSchema.properties.recordType.enum.length, 63);
  assert.ok(listTool.inputSchema.properties.recordType.enum.includes("invoices"));
});

test("record types match the SDK when it is built", () => {
  const types = getRecordTypes();
  assert.equal(types.length, 63);
  assert.deepEqual([...types].sort(), [...FALLBACK_RECORD_TYPES].sort());
});

test("tools/call forwards to the transport and returns JSON text", async () => {
  const transport = fakeTransport();
  const server = createMcpServer({ transport });
  const res = await server.handleMessage({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "qbd_list_records", arguments: { recordType: "customers", limit: 10 } },
  });
  assert.equal(res.result.isError, undefined);
  const body = JSON.parse(res.result.content[0].text);
  assert.equal(body.data[0].name, "Acme");
  assert.deepEqual(transport.calls[0], ["listRecords", { recordType: "customers", limit: 10 }]);
});

test("read-only mode hides the write tools and refuses write calls", async () => {
  const server = createMcpServer({ transport: fakeTransport(), readOnly: true });
  const names = server.listTools().map((tool) => tool.name);
  assert.ok(!names.includes("qbd_create_record"));
  assert.ok(!names.includes("qbd_delete_record"));
  assert.ok(names.includes("qbd_list_records"));
  const res = await server.handleMessage({
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: { name: "qbd_create_record", arguments: { recordType: "customers", data: {} } },
  });
  assert.equal(res.result.isError, true);
  assert.match(res.result.content[0].text, /read-only/);
});

test("unknown tool returns an error result, not a crash", async () => {
  const server = createMcpServer({ transport: fakeTransport() });
  const res = await server.handleMessage({
    jsonrpc: "2.0",
    id: 5,
    method: "tools/call",
    params: { name: "qbd_fly_to_moon", arguments: {} },
  });
  assert.equal(res.result.isError, true);
  assert.match(res.result.content[0].text, /Unknown tool/);
});

test("with no API key, a tool call errors cleanly and names the env var", async () => {
  const saved = process.env["DESKLINE_API_KEY"];
  delete process.env["DESKLINE_API_KEY"];
  try {
    const server = createMcpServer({});
    const res = await server.handleMessage({
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: { name: "qbd_list_records", arguments: { recordType: "customers" } },
    });
    assert.equal(res.result.isError, true);
    assert.match(res.result.content[0].text, /DESKLINE_API_KEY/);
  } finally {
    if (saved !== undefined) process.env["DESKLINE_API_KEY"] = saved;
  }
});

test("stdio entry refuses to start with no API key", async () => {
  const env = { ...process.env };
  delete env["DESKLINE_API_KEY"];
  const child = spawn(process.execPath, [path.join(__dirname, "..", "src", "stdio.js")], {
    env,
    stdio: ["pipe", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => {
    stderr += chunk;
  });
  const code = await new Promise((resolve) => child.on("close", resolve));
  assert.equal(code, 1);
  assert.match(stderr, /DESKLINE_API_KEY/);
});

test("stdio entry answers initialize without touching the network", async () => {
  const env = {
    ...process.env,
    DESKLINE_API_KEY: "test_key",
    DESKLINE_CONNECTION_ID: "conn_test",
  };
  const child = spawn(process.execPath, [path.join(__dirname, "..", "src", "stdio.js")], {
    env,
    stdio: ["pipe", "pipe", "pipe"],
  });
  const response = new Promise((resolve, reject) => {
    let buffer = "";
    child.stdout.on("data", (chunk) => {
      buffer += chunk;
      const line = buffer.split("\n").find((entry) => entry.trim());
      if (line) resolve(JSON.parse(line));
    });
    child.on("error", reject);
    setTimeout(() => reject(new Error("no initialize response within 10s")), 10_000);
  });
  child.stdin.write(
    `${JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} })}\n`,
  );
  const res = await response;
  assert.equal(res.result.serverInfo.name, "deskline-quickbooks-desktop-mcp");
  child.kill();
});
