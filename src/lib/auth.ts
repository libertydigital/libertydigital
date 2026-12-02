import "server-only";

import { redirect } from "next/navigation";

import { getPrisma } from "@/lib/prisma";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type SupabaseAuthCompat = {
  getUser: () => Promise<{ data: { user: unknown | null } }>;
};

type SupabaseUserRecord = {
  id: string;
  email?: string | null;
};

const ADMIN_ALLOWED_EMAILS = new Set(
  (process.env.ADMIN_ALLOWED_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

export function hasAdminEmailAllowlist() {
  return ADMIN_ALLOWED_EMAILS.size > 0;
}

export function isAllowedAdminEmail(email: string | null | undefined) {
  if (!email) {
    return false;
  }

  return ADMIN_ALLOWED_EMAILS.has(email.trim().toLowerCase());
}

/** Admin access comes from the AdminUser table, never auth metadata: Supabase
 *  strips reserved keys such as admin_access, so a metadata flag is not grantable. */
export async function isAdminUserId(supabaseUserId: string | null | undefined) {
  if (!supabaseUserId) {
    return false;
  }

  const existing = await getPrisma().adminUser.findUnique({
    where: { supabaseId: supabaseUserId },
    select: { id: true },
  });

  return existing !== null;
}

export async function getOptionalAdminUser() {
  const supabase = await getSupabaseServerClient();
  const auth = supabase.auth as unknown as SupabaseAuthCompat;
  const {
    data: { user },
  } = await auth.getUser();
  const typedUser = (user as SupabaseUserRecord | null) ?? null;

  if (!typedUser?.id) {
    return null;
  }

  if (!hasAdminEmailAllowlist()) {
    // Fail closed: without an allowlist there is no way to grant admin access.
    return null;
  }

  if (!isAllowedAdminEmail(typedUser.email)) {
    return null;
  }

  if (!(await isAdminUserId(typedUser.id))) {
    return null;
  }

  return { id: typedUser.id, email: typedUser.email ?? null };
}

export async function requireAdminUser() {
  const user = await getOptionalAdminUser();

  if (!user) {
    redirect("/login");
  }

  return {
    id: user.id,
    email: user.email ?? null,
  };
}
