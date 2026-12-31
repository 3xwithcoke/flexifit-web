/**
 * FORGET PASSWORD PAGE: http://localhost:3011/forget-password
 *
 * The folder name is the URL: "forget-password".
 * Same structure as login/page.tsx: static text here, the interactive form
 * in components/auth/ForgetPasswordForm.tsx, the shell in app/(auth)/layout.tsx.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Reset password" };

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="display text-[27px] leading-[1.33]">Reset your password</h1>
      {/* &apos; is how JSX writes an apostrophe inside text. */}
      <p className="mt-1 mb-6 text-ink-soft">
        Enter your account email. We&apos;ll send a link to choose a new
        password.
      </p>

      <ForgetPasswordForm />

      <p className="mt-6 text-ink-soft">
        Remembered it?{" "}
        <Link href="/login" className="link">
          Back to sign in
        </Link>
      </p>
    </>
  );
}