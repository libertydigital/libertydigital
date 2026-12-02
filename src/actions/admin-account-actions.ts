"use server";

import { revalidatePath } from "next/cache";

import { hasAdminEmailAllowlist, isAllowedAdminEmail, requireAdminUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { getSupabaseAdminAuth } from "@/lib/supabase/admin";
import { adminAccountCreateSchema, adminAccountDeleteSchema } from "@/lib/validations";

type AdminAccountActionState =
  | { success: true; message: string }
  | { success: false; message: string };

export async function createAdminAccountAction(
  _prevState: AdminAccountActionState | undefined,
  formData: FormData,
): Promise<AdminAccountActionState> {
  await requireAdminUser();

  const parsed = adminAccountCreateSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Unable to create admin account.",
    };
  }

  if (hasAdminEmailAllowlist() && !isAllowedAdminEmail(parsed.data.email)) {
    return {
      success: false,
      message: "This email is not approved for admin access.",
    };
  }

  const supabaseAdmin = getSupabaseAdminAuth();
  try {
    const { data, error } = await supabaseAdmin.createUser({
      email: parsed.data.email,
      password: parsed.data.password,
      email_confirm: true,
    });

    if (error || !data.user) {
      return {
        success: false,
        message: "Unable to create admin account right now.",
      };
    }

    await getPrisma().adminUser.create({
      data: { supabaseId: data.user.id, email: parsed.data.email },
    });
  } catch {
    return {
      success: false,
      message: "Unable to create admin account right now.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/accounts");

  return {
    success: true,
    message: "Admin account created successfully.",
  };
}

export async function deleteAdminAccountAction(
  _prevState: AdminAccountActionState | undefined,
  formData: FormData,
): Promise<AdminAccountActionState> {
  const currentAdmin = await requireAdminUser();

  const parsed = adminAccountDeleteSchema.safeParse({
    userId: formData.get("userId"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Unable to remove admin account.",
    };
  }

  if (parsed.data.userId === currentAdmin.id) {
    return {
      success: false,
      message: "You cannot remove the admin account you are currently using.",
    };
  }

  const supabaseAdmin = getSupabaseAdminAuth();

  try {
    const { error } = await supabaseAdmin.deleteUser(parsed.data.userId);

    if (error) {
      return {
        success: false,
        message: "Unable to remove admin account right now.",
      };
    }

    await getPrisma().adminUser.deleteMany({ where: { supabaseId: parsed.data.userId } });
  } catch {
    return {
      success: false,
      message: "Unable to remove admin account right now.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/accounts");

  return {
    success: true,
    message: "Admin account removed successfully.",
  };
}
