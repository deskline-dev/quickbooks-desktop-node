import { test } from "node:test";
import assert from "node:assert/strict";
import pkg, {
  DesklineError,
  verifyWebhookSignature,
} from "../dist/index.js";
const Deskline = pkg.default;
import { createHmac } from "node:crypto";

function fakeFetch(responder) {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, init });
    const { status, body } = responder(url, init, calls.length);
    return {
      status,
      headers: { get: (n) => (n === "x-request-id" ? "req_test" : null) },
      text: async () => JSON.stringify(body),
    };
  };
  return { fetch, calls };
}

test("client requires an API key", () => {
  const saved = process.env.DESKLINE_API_KEY;
  delete process.env.DESKLINE_API_KEY;
  assert.throws(() => new Deskline({ fetch: async () => {} }), /API key is required/);
  if (saved) process.env.DESKLINE_API_KEY = saved;
});

test("list builds the connection URL and sends the bearer key", async () => {
  const { fetch, calls } = fakeFetch(() => ({
    status: 200,
    body: { data: [{ id: "1", name: "Acme" }], nextCursor: null },
  }));
  const client = new Deskline({ apiKey: "sk_test", fetch, sleep: async () => {} });
  const page = await client.forConnection("conn 1").invoices.list({ limit: 10 });
  assert.equal(page.data[0].name, "Acme");
  assert.match(calls[0].url, /\/v1\/connections\/conn%201\/invoices\?limit=10/);
  assert.equal(calls[0].init.headers.authorization, "Bearer sk_test");
});

test("auto-pagination follows cursors and stops", async () => {
  const { fetch } = fakeFetch((url) => {
    if (url.includes("cursor=c2")) {
      return { status: 200, body: { data: [{ id: "2" }], nextCursor: null } };
    }
    return { status: 200, body: { data: [{ id: "1" }], nextCursor: "c2" } };
  });
  const client = new Deskline({ apiKey: "sk_test", fetch, sleep: async () => {} });
  const all = await client.forConnection("c").customers.listAll();
  assert.deepEqual(all.map((r) => r.id), ["1", "2"]);
});

test("create sends an idempotency key", async () => {
  const { fetch, calls } = fakeFetch(() => ({ status: 200, body: { id: "9" } }));
  const client = new Deskline({ apiKey: "sk_test", fetch, sleep: async () => {} });
  await client.forConnection("c").customers.create({ name: "New" });
  assert.ok(calls[0].init.headers["idempotency-key"]);
  assert.equal(calls[0].init.method, "POST");
});

test("API errors surface the Deskline envelope", async () => {
  const { fetch } = fakeFetch(() => ({
    status: 404,
    body: { error: { code: "NOT_FOUND", message: "No such record.",
                     fix: "Check the ID.", guideUrl: "/help/not-found",
                     details: { requestId: "req_1" } } },
  }));
  const client = new Deskline({ apiKey: "sk_test", fetch, sleep: async () => {} });
  await assert.rejects(
    () => client.forConnection("c").invoices.retrieve("nope"),
    (err) => {
      assert.ok(err instanceof DesklineError);
      assert.equal(err.status, 404);
      assert.equal(err.code, "NOT_FOUND");
      assert.equal(err.fix, "Check the ID.");
      assert.equal(err.requestId, "req_1");
      return true;
    },
  );
});

test("webhook signature verification accepts a valid signature", () => {
  const secret = "whsec_test";
  const body = "{\"id\":\"evt_1\"}";
  const t = Math.floor(Date.now() / 1000);
  const v1 = createHmac("sha256", secret).update(`${t}.`).update(body).digest("hex");
  assert.equal(verifyWebhookSignature(secret, body, `t=${t},v1=${v1}`), true);
  assert.equal(verifyWebhookSignature(secret, body, `t=${t},v1=${"0".repeat(64)}`), false);
});
