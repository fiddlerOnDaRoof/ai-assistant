"use client";

import { useSearchParams } from "next/navigation";

const ERROR_MESSAGES: Record<string, string> = {
  auth_callback_failed:
    "Sign-in failed. Please try again or use a different method.",
};

export function CallbackErrorBanner() {
  const searchParams = useSearchParams();
  const errorCode = searchParams.get("error");

  if (!errorCode || !ERROR_MESSAGES[errorCode]) return null;

  return (
    <div
      role="alert"
      className="mb-4 rounded-xl border border-error-border bg-error-bg px-4 py-3 text-sm text-error"
    >
      {ERROR_MESSAGES[errorCode]}
    </div>
  );
}
