import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.png";

export default function AuthLayout({ children }) {
  const CURRENT_YEAR = 2026;
  return (
    <main className="min-h-screen bg-[#F3F6FA]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left Branding Section */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#102746] p-12 text-white lg:flex xl:p-16">
          {/* Decorative shapes */}
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#C98219]/10 blur-3xl" />

          {/* Logo */}
          <Link
            href="/"
            className="relative z-10 inline-block w-fit rounded-md bg-white px-4 py-2"
          >
            <Image src={logo} alt="Orvesta Global" width={145} priority />
          </Link>

          {/* Brand Content */}
          <div className="relative z-10 max-w-lg py-16">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D7A34D]">
              Global Vision • Trusted Partnerships
            </p>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Building a Better
              <span className="block text-[#D7A34D]">Tomorrow.</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-300">
              Welcome to ORVESTA GLOBAL COMPANY. Your trusted partner in
              Trading, Contracting, Manpower Supply, Investment and Consulting.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-sm font-semibold">Integrity</p>
                <p className="mt-1 text-xs text-slate-400">Our Foundation</p>
              </div>

              <div>
                <p className="text-sm font-semibold">Professionalism</p>
                <p className="mt-1 text-xs text-slate-400">Our Standard</p>
              </div>

              <div>
                <p className="text-sm font-semibold">Reliability</p>
                <p className="mt-1 text-xs text-slate-400">Our Promise</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-[10px] uppercase tracking-wider text-slate-400">
            <span>© {CURRENT_YEAR} Orvesta Global Company</span>
            <span>Building a Better Tomorrow</span>
          </div>
        </section>

        {/* Right Authentication Section */}
        <section className="flex min-h-screen flex-col bg-[#F3F6FA]">
          {/* Top Header - Instead of Navbar */}
          <header className="flex items-center justify-between px-5 py-5 sm:px-10 lg:justify-end lg:px-12">
            {/* Mobile Logo */}
            <Link href="/" className="rounded bg-white px-2 py-1 lg:hidden">
              <Image src={logo} alt="Orvesta Global" width={110} priority />
            </Link>

            <Link
              href="/"
              className="flex items-center gap-2 text-xs font-medium text-[#26364B] transition hover:text-[#C98219]"
            >
              <span>←</span>
              Back to Website
            </Link>
          </header>

          {/* Form Container */}
          <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
            <div className="w-full max-w-[440px]">{children}</div>
          </div>

          {/* Mobile Footer */}
          <footer className="border-t border-gray-200 px-5 py-5 text-center lg:hidden">
            <p className="text-[10px] tracking-wide text-gray-400">
              © {CURRENT_YEAR} ORVESTA GLOBAL COMPANY
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}
