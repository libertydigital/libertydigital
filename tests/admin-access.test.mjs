import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const auth = readFileSync("src/lib/auth.ts", "utf8");
const accountActions = readFileSync("src/actions/admin-account-actions.ts", "utf8");
const accountsPage = readFileSync("src/app/admin/accounts/page.tsx", "utf8");
const schema = readFileSync("prisma/schema.prisma", "utf8");

test("admin access is granted from the AdminUser table, not auth metadata", () => {
  assert.match(schema, /model AdminUser\s*\{/);
  assert.match(schema, /supabaseId\s+String\s+@unique/);
  assert.match(auth, /getPrisma\(\)\.adminUser\.findUnique/);
  assert.doesNotMatch(auth, /user_metadata|app_metadata/, "auth must not read Supabase metadata for admin access");
});

test("admin access fails closed when the email allowlist is empty", () => {
  assert.match(auth, /if \(!hasAdminEmailAllowlist\(\)\) \{\s*\n\s*\/\/[^\n]*\n\s*return null;\s*\n\s*\}/);
});

test("admin access requires an allowlisted email and a granted row", () => {
  assert.match(auth, /if \(!isAllowedAdminEmail\(typedUser\.email\)\)/);
  assert.match(auth, /await isAdminUserId\(typedUser\.id\)/);
});

test("creating an admin account records the grant instead of a metadata flag", () => {
  assert.match(accountActions, /getPrisma\(\)\.adminUser\.create/);
  assert.doesNotMatch(accountActions, /admin_access/, "the metadata flag is stripped by Supabase");
});

test("removing an admin account also revokes the grant", () => {
  assert.match(accountActions, /adminUser\.deleteMany\(\{ where: \{ supabaseId: parsed\.data\.userId \} \}\)/);
});

test("the accounts list is built from granted rows rather than metadata", () => {
  assert.match(accountsPage, /getPrisma\(\)\.adminUser\.findMany/);
  assert.match(accountsPage, /grantedIds\.has\(user\.id\)/);
  assert.doesNotMatch(accountsPage, /isAdminUserRecord|admin_access/);
});
