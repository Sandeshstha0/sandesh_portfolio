
const education = [
  {
    degree: "Bachelor of Information Communication Technology Education (BICTE)",
    institution: "Aadikavi Bhanubhakta Campus",
    location: "Tanahun, Nepal",
    period: "2020 – 2025",
    result: "GPA 3.25",
    status: "Completed",
    description:
      "Academic foundation in information and communication technology, combining computing knowledge, educational technology and practical ICT skills.",
    highlights: [
      "Information and Communication Technology",
      "Computer Science Fundamentals",
      "Programming and Software Development",
      "Educational Technology",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="section-shell scroll-mt-28 py-16"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            ACADEMIC BACKGROUND
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
            My <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Education.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/60 md:text-base">
            My educational journey and the academic foundation
            behind my interest in technology and software development.
          </p>
        </div>

        <span className="text-xs font-semibold tracking-widest text-blue-300/50">
          04 / EDUCATION
        </span>
      </div>

      <div className="relative ml-2 border-l border-blue-400/20 pl-7 md:ml-6 md:pl-12">
        {education.map((item, index) => (
          <article key={index} className="relative pb-8">
            <div className="absolute -left-[35px] top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#06142f] shadow-[0_0_15px_rgba(34,211,238,0.5)] md:-left-[53px]">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            </div>

            <div className="group rounded-3xl border border-blue-300/15 bg-gradient-to-br from-blue-950/70 to-[#07152d]/90 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 md:p-9">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-2xl text-cyan-300">
                    🎓
                  </div>

                  <div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      {item.status}
                    </span>

                    <h3 className="mt-4 max-w-2xl text-xl font-bold leading-snug text-white md:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mt-3 font-semibold text-cyan-300">
                      {item.institution}
                    </p>

                    <p className="mt-1 text-sm text-blue-100/50">
                      {item.location}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 rounded-xl border border-blue-300/10 bg-blue-400/5 px-4 py-3">
                  <p className="text-xs text-blue-200/50">
                    Study period
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {item.period}
                  </p>
                </div>
              </div>

              <div className="my-7 h-px bg-gradient-to-r from-blue-400/30 to-transparent" />

              <p className="text-sm leading-7 text-blue-100/65">
                {item.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-blue-200/50">
                    Academic Result
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-cyan-300">
                    {item.result}
                  </p>
                </div>

                <div className="max-w-lg">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-100/60">
                    Areas of Study
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-lg border border-blue-300/10 bg-blue-400/5 px-3 py-2 text-xs text-blue-100/70"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
