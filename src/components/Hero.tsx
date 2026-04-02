import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(15,23,42,0.9),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:flex lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-300">
            Non-Violent Strategy for Civilian Protection & Peace
          </div>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-white lg:text-7xl">
            Building a safer and more peaceful future for Gambela
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            A long-term strategy to protect civilians, strengthen lawful advocacy,
            support displaced people, improve livelihoods, and achieve sustainable peace
            through discipline, dialogue, and non-violent action.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/strategy"
              className="rounded-xl bg-amber-400 px-6 py-4 font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              Read the Strategy
            </Link>

            <Link
              href="/apply"
              className="rounded-xl border border-slate-700 px-6 py-4 font-semibold text-white transition hover:border-slate-500 hover:bg-slate-900"
            >
              Apply for Membership
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}