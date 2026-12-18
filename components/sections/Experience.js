
const responsibilities = [
  "Managing and maintaining company IT operations and systems.",
  "Developing and maintaining the company's website.",
  "Providing technical support and troubleshooting hardware and software issues.",
  "Supporting digital operations and improving technology workflows.",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-shell scroll-mt-28 py-16"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            PROFESSIONAL JOURNEY
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            Work <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Experience.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/60 md:text-base">
            My professional experience, responsibilities and contributions
            in technology and software development.
          </p>
        </div>

        <span className="text-xs font-semibold tracking-widest text-blue-300/50">
          03 / EXPERIENCE
        </span>
      </div>

      <div className="relative ml-2 border-l border-blue-400/20 pl-7 md:ml-6 md:pl-12">
        <div className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#06142f] shadow-[0_0_18px_rgba(34,211,238,0.7)]" />

        <article className="group relative overflow-hidden rounded-3xl border border-blue-300/15 bg-gradient-to-br from-blue-950/70 to-[#07152d]/90 p-6 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 md:p-9">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-[90px] transition duration-500 group-hover:bg-cyan-400/10" />

          <div className="relative">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Currently working
                </span>

                <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">
                  IT Technician
                </h3>

                <p className="mt-2 text-lg font-semibold text-cyan-300">
                  Lasata Department Stores
                </p>

                <p className="mt-2 text-sm text-blue-100/50">
                  Damauli, Tanahun, Nepal
                </p>
              </div>

              <div className="rounded-xl border border-blue-300/10 bg-blue-400/5 px-4 py-3 md:text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-200/50">
                  Employment period
                </p>
                <p className="mt-1 font-semibold text-white">
                  March 2026 – Present
                </p>
              </div>
            </div>

            <div className="my-7 h-px bg-gradient-to-r from-blue-400/30 via-blue-300/10 to-transparent" />

            <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-blue-100/70">
              Key Responsibilities
            </h4>

            <div className="grid gap-4 md:grid-cols-2">
              {responsibilities.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-xs text-cyan-300">
                    ✓
                  </span>
                  <p className="text-sm leading-7 text-blue-100/70">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["IT Operations", "Web Development", "Technical Support", "System Maintenance"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-blue-300/10 bg-blue-400/5 px-3 py-2 text-xs font-medium text-blue-200/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
