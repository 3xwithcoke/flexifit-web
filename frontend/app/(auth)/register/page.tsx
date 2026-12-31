/**
 * REGISTER PAGE: http://localhost:3011/register
 *
 * Same structure as login/page.tsx: static text here, the interactive form
 * in components/auth/RegisterForm.tsx, the shell in app/(auth)/layout.tsx.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="display text-[27px] leading-[1.33]">Create your account</h1>
      <p className="mt-1 mb-6 text-ink-soft">It takes four fields.</p>

      <RegisterForm />

      <p className="mt-6 text-ink-soft">
        Already have an account?{" "}
        <Link href="/login" className="link">
          Sign in
        </Link>
      </p>
    </>
  );
}