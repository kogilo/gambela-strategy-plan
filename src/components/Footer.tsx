// src/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-white">
              Gambela Strategic Peace Platform
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-400">
              A platform for civilian protection, non-violent strategy,
              sustainable development, lawful advocacy, and long-term peace in Gambela.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Strategy
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link href="/strategy" className="text-slate-400 hover:text-white">
                Vision & Mission
              </Link>
              <Link href="/map" className="text-slate-400 hover:text-white">
                Strategic Map
              </Link>
              <Link href="/scorecard" className="text-slate-400 hover:text-white">
                Balanced Scorecard
              </Link>
              <Link href="/timeline" className="text-slate-400 hover:text-white">
                Timeline
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
              Membership
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <Link href="/apply" className="text-slate-400 hover:text-white">
                Apply
              </Link>
              <Link href="/dashboard" className="text-slate-400 hover:text-white">
                Dashboard
              </Link>
              <Link href="/members" className="text-slate-400 hover:text-white">
                Members Area
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6">
          <p className="text-sm text-slate-500">
            © 2026 Gambela Strategic Peace Platform. Built for lawful, non-violent advocacy and civilian protection.
          </p>
        </div>
      </div>
    </footer>
  );
}