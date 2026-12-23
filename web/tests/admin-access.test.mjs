import assert from "node:assert/strict";
import { test } from "node:test";
import { checkAdmin, loginInput } from "../src/lib/admin-access.ts";

function client({ user = { id: "verified-user", is_anonymous: false }, authError = null, membership = null, dbError = null } = {}) {
  return {
    auth: { async getUser() { return { data: { user }, error: authError }; } },
    from(table) {
      assert.equal(table, "admin_users");
      return { select(column) {
        assert.equal(column, "user_id");
        return { eq(column, id) {
          assert.equal(column, "user_id"); assert.equal(id, user.id);
          return { async maybeSingle() { return { data: membership, error: dbError }; } };
        } };
      } };
    },
  };
}

test("unverified, missing, or anonymous identities cannot become admins", async () => {
  assert.equal(await checkAdmin(client({ user: null })), "anonymous");
  assert.equal(await checkAdmin(client({ authError: new Error("invalid token"), membership: { user_id: "verified-user" } })), "anonymous");
  assert.equal(await checkAdmin(client({ user: { id: "verified-user", is_anonymous: true }, membership: { user_id: "verified-user" } })), "denied");
});

test("user metadata cannot grant admin access", async () => {
  assert.equal(await checkAdmin(client({ user: { id: "verified-user", user_metadata: { role: "admin" } } })), "denied");
});

test("only database membership matching the verified identity is accepted", async () => {
  assert.equal(await checkAdmin(client({ membership: { user_id: "verified-user" } })), "admin");
  assert.equal(await checkAdmin(client({ membership: { user_id: "someone-else" } })), "denied");
  assert.equal(await checkAdmin(client()), "denied");
});

test("database or auth transport failures fail closed", async () => {
  assert.equal(await checkAdmin(client({ dbError: new Error("missing migration") })), "unavailable");
  assert.equal(await checkAdmin({ auth: { getUser: async () => { throw new Error("offline"); } } }), "unavailable");
});

test("login input rejects malformed or excessive fields and preserves password whitespace", () => {
  const data = new FormData();
  assert.equal(loginInput(data), null);
  data.set("email", " admin@example.invalid "); data.set("password", " pass phrase ");
  assert.deepEqual(loginInput(data), { email: "admin@example.invalid", password: " pass phrase " });
  data.set("email", "not-an-email"); assert.equal(loginInput(data), null);
  data.set("email", "admin@example.invalid"); data.set("password", "x".repeat(257)); assert.equal(loginInput(data), null);
  data.set("password", ""); assert.equal(loginInput(data), null);
});
