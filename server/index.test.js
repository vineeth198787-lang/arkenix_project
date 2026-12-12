import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { once } from "node:events";
import { app } from "./index.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (!server?.listening) return;
  server.close();
  await once(server, "close");
});

test("contact endpoint rejects invalid email addresses", async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test User",
      email: "not-an-email",
      subject: "Test",
      message: "Message",
    }),
  });

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /valid name, email, subject, and message/i);
});

test("newsletter endpoint requires a valid email address", async () => {
  const response = await fetch(`${baseUrl}/api/newsletter`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "" }),
  });

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /valid email address/i);
});
