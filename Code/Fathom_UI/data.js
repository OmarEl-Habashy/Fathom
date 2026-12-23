// One example run, shared by both views. All names and numbers are sample data.
export const store = { answers: {}, q: 0, phase: 2, tab: {}, status: { orders: "open", paid: "open" }, frame: { orders: 2, paid: 2 }, facts: {}, evidence: "Trace", agent: "Claude Code", rules: {}, pr: "open" };
export const open = () => Object.values(store.status).filter((s) => s !== "fixed").length;

export const apps = [
  { id: "shop-demo", note: "Online shop", when: "Checked today", kind: "storm", verdict: "Blocked", say: "2 problems can hurt your customers." },
  { id: "booking-app", note: "Salon bookings", when: "Checked yesterday", kind: "fog", verdict: "Not yet", say: "We need 1 answer from you to be sure." },
  { id: "notes-crm", note: "Client notes", when: "Checked last week", kind: "clear", verdict: "Safe to ship", say: "Every must-pass check passed." },
];
export const phases = [
  ["Reading your app", "What it does and what it promises", "Understand"],
  ["Starting a private copy", "Your real app and data are never touched", "Prepare"],
  ["Acting like your customers", "Signing up, ordering, paying, trying to break in", "Plan and test"],
  ["Double-checking every problem", "Each one must happen again before you hear about it", "Judge and fix"],
  ["Writing your report", "One answer first, then the reasons", "Report"],
];
export const questions = [
  { q: "Should guests be able to check out without an account?", src: ["README.md", "Checkout page text"], fact: "Guests can check out without an account" },
  { q: "After a refund, should the order stay in the customer’s history?", src: ["Refund policy page"], fact: "Refunded orders stay in the order history" },
  { q: "Can one customer use the code SAVE10 more than once?", src: ["Promo banner text"], fact: "SAVE10 works more than once per customer" },
];
export const problems = {
  orders: {
    title: "A customer can read other customers’ orders", kind: "Privacy",
    why: "Anyone with an account can see names, addresses and what people bought.",
    steps: ["Sign in as customer A", "Change the order number in the link", "Customer B’s order opens"],
    want: "“Order not found”", got: "Customer B’s name, address and total",
    prompt: "In my shop app, customers can open other customers’ orders by changing the order number in the link.\n\nFix it in the database: on the orders table, replace the read policy so a signed-in customer can only read rows where user_id is their own id. Keep checkout and the admin page working.\n\nWhen you finish, tell me which files you changed.",
  },
  paid: {
    title: "A failed payment still marks the order as paid", kind: "Payments",
    why: "You could send products to people who never paid.",
    steps: ["Pay with a test card that is always declined", "The payment fails", "The order still says Paid"],
    want: "Order stays “Unpaid”", got: "Order says “Paid”, $80.00",
    prompt: "In my shop app, an order is marked as paid even when the card is declined.\n\nOnly mark an order as paid after Stripe confirms the payment in the webhook (payment_intent.succeeded). If the payment fails, keep the order unpaid and show the customer a message to try again.\n\nWhen you finish, tell me which files you changed.",
  },
};
export const facts = [
  ["Only the owner can see the admin page", "Read in 2 places", "README.md, admin page text", 2],
  ["Customers can see only their own orders", "Read in 2 places", "Privacy page, order page text", 2],
  ["Orders over $50 ship free", "Read in 1 place", "Homepage banner", 1],
  ["Customers can cancel within 24 hours", "Read in 1 place", "Help page", 1],
];

export const prs = [
  { lane: "Fix now", n: 48, t: "Add guest checkout", by: "Claude Code", m: "2 findings, both reproduced 3 of 3", go: 1 },
  { lane: "Your call", n: 47, t: "Refactor cart totals", by: "Cursor", m: "1 ambiguous result, needs an intent answer" },
  { lane: "Clear", n: 46, t: "Update shipping copy", by: "Lovable", m: "9 affected tests passed" },
  { lane: "Clear", n: 45, t: "Upgrade date library", by: "You", m: "31 affected tests passed" },
];
export const lanes = [["Fix now", "Would break production"], ["Your call", "The judge abstained"], ["Clear", "All gates passed"]];
export const trend = [7, 6, 6, 4, 5, 3, 4, 2];
export const gantt = [
  ["Understand", [[0, 5, "Codebase Analyst", "DeepSeek V4.1 Flash"], [0, 4, "Intent Analyst", "GPT-6 Luna"]]],
  ["Prepare", [[5, 7, "Build", "failed"], [7, 9, "Build, retry 1", "ok"]]],
  ["Plan and test", [[9, 11, "Test Strategist", ""], [11, 20, "Test Author ×4", ""], [11, 22, "User-Flow Agent ×2", ""]]],
  ["Judge and fix", [[22, 27, "Failure Judge", "GPT-6 Luna"]]],
  ["Report", [[27, 29, "Summary", ""]]],
];
export const findings = {
  orders: {
    title: "Order rows readable across users", sev: "Security", cwe: "CWE-639", where: "supabase/policies/orders_policy.sql", route: "GET /orders/:id", p: "0.96", votes: [1, 1, 1, 1, 1],
    want: "404 or empty result", got: "200 with user B’s order",
    ev: {
      Trace: ["09:14:02  sign in            user_a", "09:14:03  GET /orders/1041   200  own order", "09:14:05  GET /orders/1042   200  owner = user_b", "09:14:05  assert status in (403, 404)   FAILED", "           repeated in 3 fresh sandboxes   3 of 3"],
      Log: ["select * from orders where id = 1042", "role = authenticated   sub = user_a", "policy \"read orders\"   using (true)", "rows returned: 1"],
      Response: ["HTTP/1.1 200 OK", "{", "  \"id\": 1042,", "  \"user_id\": \"user_b\",", "  \"address\": \"[redacted]\",", "  \"total\": 80.00", "}"],
    },
    diff: [["", "create policy \"read orders\" on orders"], ["", "  for select to authenticated"], ["-", "  using (true);"], ["+", "  using (auth.uid() = user_id);"]], file: "orders_policy.sql",
    test: "test('a customer cannot open another customer\\'s order', async ({ asUser }) => {\n  const a = await asUser('user_a');\n  const res = await a.get('/orders/1042');   // belongs to user_b\n  expect([403, 404]).toContain(res.status());\n});",
  },
  paid: {
    title: "Order marked paid after declined charge", sev: "Payments", cwe: "CWE-841", where: "app/api/checkout/route.ts", route: "POST /api/checkout", p: "0.91", votes: [1, 1, 1, 1, 1],
    want: "orders.status = unpaid", got: "orders.status = paid",
    ev: {
      Trace: ["09:19:40  POST /api/checkout  card = always declined", "09:19:41  stripe            card_declined", "09:19:41  orders.status     paid", "09:19:41  assert status = unpaid        FAILED", "           repeated in 3 fresh sandboxes   3 of 3"],
      Log: ["checkout: creating order 1057", "stripe: StripeCardError card_declined", "checkout: update orders set status = 'paid'", "checkout: 200"],
      Response: ["HTTP/1.1 200 OK", "{", "  \"order\": 1057,", "  \"status\": \"paid\",", "  \"total\": 80.00", "}"],
    },
    diff: [["", "const order = await createOrder(cart);"], ["-", "await charge(order).catch(log);"], ["-", "await markPaid(order.id);"], ["+", "await charge(order);"], ["+", "// webhook marks it paid on payment_intent.succeeded"]], file: "route.ts",
    test: "test('a declined card leaves the order unpaid', async ({ checkout, db }) => {\n  const { order } = await checkout({ card: 'always-declined' });\n  const row = await db.orders.find(order);\n  expect(row.status).toBe('unpaid');\n});",
  },
};
export const gates = ["Failing test now passes", "Kept tests pass 3 times", "No new scanner findings", "60 changed lines or fewer", "No check removed or weakened", "Mutation score holds", "App builds and responds"];
export const rules = [
  ["Customers read only their own orders", "README.md, privacy page", 12, 0, "Active"],
  ["Money values are integers in cents", "AGENTS.md", 9, 1, "Active"],
  ["Guests can check out without an account", "Answered by the owner", 3, 0, "Active"],
  ["Refunds need an admin role", "1 source: admin page text", 1, 2, "Under review"],
];
export const reach = { routes: 24, hit: [3, 9, 10], names: ["/orders/:id", "/checkout", "/api/checkout"] };
