import assert from "node:assert/strict";
import test from "node:test";
import handleContactRequest from "../api/contact.js";

test("POST /api/contact runs in Node and submits the registration to Resend", async (t) => {
  // Keep this test independent of real credentials and never send mail.
  process.env.RESEND_API_KEY = "test-only";
  process.env.RESEND_FROM_EMAIL = "test@example.com";
  const send = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ id: "test-email" }),
  );
  const body = {
    fullName: "Khách thử nghiệm",
    email: "customer@example.com",
    phone: "0900000000",
    company: "Cửa hàng mẫu",
    productName: "FoSales – Bán hàng tại quầy (POS)",
    intent: "demo",
  };
  const result = await handleContactRequest({ method: "POST", body }, {
    status(code) {
      return { json: (data) => ({ code, data }) };
    },
  });

  assert.deepEqual(result, { code: 200, data: { ok: true, id: "test-email" } });
  assert.equal(send.mock.callCount(), 1);
  const [url, options] = send.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails");
  const message = JSON.parse(options.body);
  assert.equal(message.reply_to, body.email);
  assert.ok(message.text.includes(body.productName));
});
