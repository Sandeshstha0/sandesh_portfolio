
const services = [
  {
    number: "01",
    icon: "✳",
    title: "AI & Machine Learning",
    description:
      "Building intelligent applications that use machine learning to analyze data, identify patterns, and support smarter decisions.",
    tags: ["Python", "Scikit-learn", "Pandas"],
  },
  {
    number: "02",
    icon: "⌘",
    title: "Full-Stack Development",
    description:
      "Developing responsive, scalable web applications with modern frontend interfaces and reliable backend systems.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    number: "03",
    icon: "◉",
    title: "AI Chatbots & RAG",
    description:
      "Creating AI-powered assistants that answer questions using business knowledge, uploaded documents, and contextual information.",
    tags: ["Gemini AI", "FastAPI", "RAG"],
  },
  {
    number: "04",
    icon: "⟳",
    title: "Business Automation",
    description:
      "Building software solutions that simplify repetitive business tasks, streamline workflows, and improve operational efficiency.",
    tags: ["APIs", "Automation", "Integration"],
  },
  {
    number: "05",
    icon: "▥",
    title: "Predictive Analytics",
    description:
      "Transforming business data into useful insights through predictive models, customer analysis, and interactive dashboards.",
    tags: ["Machine Learning", "Data Analysis", "Dashboards"],
  },
  {
    number: "06",
    icon: "⌘",
    title: "API & Backend Development",
    description:
      "Developing backend services, REST APIs, database integrations, and reliable application architectures.",
    tags: ["Go", "Python", "PostgreSQL"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden px-5 py-24 text-white tablet:px-10 laptop:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            What I Offer
          </p>

          <h2 className="text-4xl font-bold leading-tight tablet:text-5xl">
            Services &{" "}
            <span className="text-blue-400">Solutions</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-400">
            I combine software engineering, artificial intelligence, and
            problem-solving to build practical digital solutions for
            individuals and businesses.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 tablet:grid-cols-2 laptop:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#10264a]/90 to-[#091831]/90 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/0 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

              <div className="relative z-10">
                {/* Number and icon */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-blue-400/70">
                    {service.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-2xl text-blue-400 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-blue-500/20">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold transition-colors group-hover:text-blue-300">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-400">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom accent */}
                <div className="mt-7 h-px w-full bg-white/10">
                  <div className="h-px w-0 bg-blue-400 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing message */}
        <div className="mt-12 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-7 tablet:flex tablet:items-center tablet:justify-between tablet:gap-8">
          <div>
            <h3 className="text-xl font-bold">
              Have a project in mind?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Let&apos;s discuss how technology can help bring your idea to life.
            </p>
          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-400 hover:shadow-lg hover:shadow-blue-500/20 tablet:mt-0"
          >
            Let&apos;s Work Together
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
