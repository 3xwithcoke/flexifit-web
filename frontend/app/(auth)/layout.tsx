 "use client";

/**
 * AUTH LAYOUT: the shared shell around /login, /register and /forget-password.
 *
 * ROUTE GROUP: the folder is named "(auth)" with parentheses. Parentheses
 * mean "group these pages, but leave the folder name out of the URL".
 * So app/(auth)/login/page.tsx is "/login", not "/auth/login".
 * The point of the group is this file: every page inside shares this layout.
 *
 * What you see on a large screen (1024px and wider):
 *
 *   +--------------------------------+----------------------+
 *   | Sprint                        /                       |
 *   |                              |                        |
 *   |   picture, full screen       |    white sheet:        |
 *   |                              |    heading + form      |
 *   |                              |    (the current page)  |
 *   |                               \                       |
 *   +--------------------------------+----------------------+
 *
 * On smaller screens the picture is a banner at the top and the sheet slides
 * up over it, like a drawer:
 *
 *   +------------------+
 *   | Sprint           |
 *   |                  |
 *   |/----------------\|
 *   |  heading + form  |
 *   +------------------+
 *
 * The links between the three pages live in the pages themselves
 * ("Forgot password?", "Create an account", ...), not in this layout.
 */
import Image from "next/image";
import Link from "next/link";
import wallpaper from "@/public/image.jpeg";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col lg:grid lg:grid-cols-[1fr_minmax(440px,38vw)]">
      {/* Keep the wallpaper only in the image column on desktop. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[30dvh] lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[62vw]">
        <Image
          src={wallpaper}
          alt="FlexiFit gym"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 1023px) 100vw, 62vw"
          quality={90}
          className="object-cover object-center"
        />
      </div>

      {/* Brand lockup in the top-left corner. */}
      <header className="on-image min-h-[30dvh] p-6 text-white lg:col-start-1 lg:row-start-1 lg:p-10">
        <Link
          href="/"
          aria-label="FlexiFit home"
          className="flex w-fit items-center gap-2.5 rounded-sm"
        >
          <span className="flex size-10 items-center justify-center rounded-[12px] bg-white text-[#1f1f1f]" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7">
              <path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="display text-[26px] leading-none">
            Flexi<span className="text-white/70">Fit</span>
          </span>
        </Link>
      </header>

      {/* SHEET: {children} is the current page: login/page.tsx,
          register/page.tsx or forget-password/page.tsx.
          Phones: `-mt-6` pulls the sheet up over the picture and the TOP
          corners are round. Large screens: no overlap, LEFT corners round,
          content centred vertically. */}
      <main className="relative -mt-6 flex flex-1 justify-center rounded-t-card bg-canvas px-6 py-10 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:min-h-dvh lg:items-center lg:rounded-t-none lg:rounded-l-card lg:px-12">
        <div className="w-full max-w-[360px]">{children}</div>
      </main>
    </div>
  );
}