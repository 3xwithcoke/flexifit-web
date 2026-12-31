import Image from "next/image";
import Link from "next/link";
import wallpaper from "@/public/image.jpeg";

const features = [
  "Smart gym access",
  "Flexible memberships",
  "24/7 training",
];

export default function Home() {
  return (
    <div className="on-image relative flex min-h-dvh flex-col overflow-hidden bg-[#1f1f1f] text-white">
      <header className="relative z-20 flex min-h-20 items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="FlexiFit home" className="flex items-center gap-2.5 rounded-sm">
          <span className="flex size-10 items-center justify-center rounded-[12px] bg-white text-[#1f1f1f]" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" className="size-7">
              <path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="display text-[26px] leading-none">
            Flexi<span className="text-white/70">Fit</span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-4">
          <Link href="/login" className="flex min-h-11 items-center rounded-full px-3 text-sm font-semibold hover:bg-white/10 sm:px-4">
            Sign in
          </Link>
          <Link href="/register" className="btn min-h-11 border border-white/20 bg-white px-4 text-sm text-[#1f1f1f] hover:bg-white/90 sm:px-5">
            Join now
          </Link>
        </nav>
      </header>

      <main className="relative z-10 grid flex-1 lg:grid-cols-[44%_56%]">
        <section className="flex flex-col justify-end px-6 pb-10 pt-16 lg:px-10 lg:pb-14 lg:pt-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-white/55">
            Smart gym access
          </p>
          <h1 className="display max-w-[11ch] text-[46px] leading-[0.98] sm:text-6xl lg:text-[82px]">
            Train on your terms.
          </h1>
          <p className="mt-6 max-w-[42ch] text-base leading-7 text-white/70 sm:text-lg">
            Flexible gym access, modern facilities, and a membership that fits your schedule.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn bg-white px-6 text-[#1f1f1f] hover:bg-white/90">
              Create an account
            </Link>
            <Link href="/login" className="btn border border-white/25 px-6 text-white hover:bg-white/10">
              Sign in
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-sm text-white/70">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="relative min-h-[38dvh] overflow-hidden lg:min-h-0">
          <Image
            src={wallpaper}
            alt="FlexiFit gym"
            fill
            priority
            placeholder="blur"
            sizes="(max-width: 1023px) 100vw, 56vw"
            quality={90}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f1f1f]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1f1f1f] lg:via-[#1f1f1f]/10 lg:to-transparent" />
        </section>
      </main>
    </div>
  );
}