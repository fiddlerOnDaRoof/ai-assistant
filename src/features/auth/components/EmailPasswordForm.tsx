"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { loginSchema, type LoginFormData } from "../lib/schema";
import { signInWithPassword } from "../lib/actions";

export function EmailPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("next") || "/home";
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(data: LoginFormData) {
    setServerError(null);

    const result = await signInWithPassword(data.email, data.password, redirectTo);

    if (result.error) {
      setServerError(result.error);
      return;
    }

    if (result.data?.redirectTo) {
      router.push(result.data.redirectTo);
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Server Error Banner */}
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-error-border bg-error-bg px-4 py-3 text-sm text-error"
        >
          {serverError}
        </div>
      )}

      {/* Email Field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`w-full rounded-xl border bg-input-bg px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-all focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.email ? "border-error" : "border-border"
          }`}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-error">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-foreground"
          >
            Password
          </label>
          <button
            type="button"
            onClick={() => {
              // Could open modal or navigate — for now inline link style
              router.push("/forgot-password");
            }}
            className="text-xs text-primary hover:text-primary-hover transition-colors"
          >
            Forgot password?
          </button>
        </div>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          {...register("password")}
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          className={`w-full rounded-xl border bg-input-bg px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-all focus:ring-2 focus:ring-primary/30 focus:border-primary ${
            errors.password ? "border-error" : "border-border"
          }`}
        />
        {errors.password && (
          <p id="password-error" className="mt-1.5 text-xs text-error">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-hover focus:ring-2 focus:ring-primary/30 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in...
          </span>
        ) : (
          "Sign in"
        )}
      </button>
    </form>
  );
}
