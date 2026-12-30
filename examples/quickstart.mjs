// Quickstart: list customers from a connected company file.
// Run with DESKLINE_API_KEY and a real connection ID:
//   DESKLINE_API_KEY=... node examples/quickstart.mjs conn_...
import pkg from "../dist/index.js";
const Deskline = pkg.default;

const client = new Deskline();
const qbd = client.forConnection(process.argv[2]);
for await (const customer of await qbd.customers.list({ limit: 50 })) {
  console.log(customer.id, customer.name);
}
