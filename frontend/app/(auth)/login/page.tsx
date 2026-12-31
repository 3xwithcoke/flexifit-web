/**
 * LOGIN PAGE: http://localhost:3011/login
 *
 * A page is a Server Component: it renders the static parts (heading, text,
 * links) and places the interactive form, a Client Component, inside.
 * Keeping the form in its own file (components/auth/LoginForm.tsx) means
 * only the form's JavaScript is sent to the browser.
 *
 * The white sheet and wallpaper around this content come from
 * app/(auth)/layout.tsx.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/LoginForm";

// Browser tab title. The root layout turns it into "Sign in | Website".
export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="display text-[27px] leading-[1.33]">Sign in</h1>
      <p className="mt-1 mb-6 text-ink-soft">
        Use the email you registered with.
      </p>

      <LoginForm />

      <p className="mt-6 text-ink-soft">
        New to Website?{" "}
        <Link href="/register" className="link">
          Create an account
        </Link>
      </p>
    </>
  );
}