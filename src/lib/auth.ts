import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Get the current authenticated user
 * Returns null if not authenticated
 */
export async function getUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/**
 * Require authentication - redirects to login if not authenticated
 * Use in protected pages/routes
 */
export async function requireAuth() {
  const user = await getUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

/**
 * Require guest (unauthenticated) - redirects to dashboard if authenticated
 * Use in auth pages (login, signup)
 */
export async function requireGuest() {
  const user = await getUser();
  if (user) {
    redirect("/dashboard");
  }
}

/**
 * Sign out the current user
 */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
