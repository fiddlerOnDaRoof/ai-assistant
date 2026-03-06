import { Suspense } from "react";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { GoogleSignInButton } from "@/features/auth/components/GoogleSignInButton";
import { EmailPasswordForm } from "@/features/auth/components/EmailPasswordForm";
import { CallbackErrorBanner } from "@/features/auth/components/CallbackErrorBanner";

export const metadata = {
  title: "Sign In — AI Assistant",
  description: "Sign in to your AI Assistant account",
};

function LoginContent() {
  return (
    <AuthLayout>
      {/* Show error from OAuth callback failures */}
      <CallbackErrorBanner />

      {/* Google OAuth */}
      <GoogleSignInButton />

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-card-bg px-3 text-muted">or continue with email</span>
        </div>
      </div>

      {/* Email / Password Form */}
      <EmailPasswordForm />

      {/* Sign Up Link */}
      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <a
          href="/signup"
          className="font-medium text-primary hover:text-primary-hover transition-colors"
        >
          Sign up
        </a>
      </p>
    </AuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}
