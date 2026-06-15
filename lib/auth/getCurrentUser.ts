import { auth } from "@/lib/auth/server";

export async function getCurrentUser() {
  const result = await auth.getSession();
  return result.data?.user ?? null;
}