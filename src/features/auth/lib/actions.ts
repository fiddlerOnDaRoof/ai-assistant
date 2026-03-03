"use server";

import { createClient } from "@/lib/supabase/server";

export type AuthResult = {
  data: { redirectTo: string } | null;
  error: string | null;
};

export async function signInWithPassword(
  email: string,
  password: string,
  redirectTo?: string
): Promise<AuthResult> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.includes("Email not confirmed")) {
      return {
        data: null,
        error: "Please check your email and confirm your account before signing in.",
      };
    }
    if (error.message.includes("Invalid login credentials")) {
      return {
        data: null,
        error: "Invalid email or password. Please try again.",
      };
    }
    return { data: null, error: error.message };
  }

  return {
    data: { redirectTo: redirectTo || "/home" },
    error: null,
  };
}

export async function signUp(
  email: string,
  password: string
): Promise<AuthResult> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return { data: null, error: error.message };
  }

  return {
    data: null,
    error: null,
  };
}

export async function resetPassword(email: string): Promise<AuthResult> {
  const supabase = await createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/auth/callback?next=/reset-password`,
  });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: null, error: null };
}
