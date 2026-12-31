/**
 * ROOT LAYOUT: wraps every page in the app.
 *
 * In the App Router, a layout.tsx file wraps all pages in its folder and in
 * the folders below it. This one sits at the top of app/, so it is the only
 * place that renders <html> and <body>.
 *
 * It is a Server Component (no "use client"), so it runs on the server and
 * sends no JavaScript of its own to the browser.
 */
import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";

// next/font downloads the font at build time and serves it from this site,
// so the browser never calls Google. `variable` exposes it as a CSS variable
// that globals.css reads (--font-sans: var(--font-mona)).
// `axes: ["wdth"]` also loads the font's width axis, used by the .display class.
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Text for the browser tab and search engines. A page can export its own
// `metadata`; its title is dropped into the %s slot of `template`.
// Example: the login page sets title "Sign in", so the tab reads "Sign in | My Website".
export const metadata: Metadata = {
  title: { default: "My Website", template: "%s | My Website" },
  description: "Create an account, sign in, or reset a password.",
};

// LayoutProps<"/"> is a global type that Next.js generates for you.
// It types `children`, which is the page being shown.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mona.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}