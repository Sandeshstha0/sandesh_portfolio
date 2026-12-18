
import { useState } from "react";
import data from "../../data/portfolio.json";

const categoryDetails = {
  "Frontend Development": {
    subtitle: "Modern, responsive websites and web applications built to solve real-world problems.",
    number: "01",
    icon: "◈",
  },
  "AI & Machine Learning": {
    subtitle: "Intelligent systems, AI-powered applications, and predictive analytics solutions.",
    number: "02",
    icon: "✳",
  },
};

const projectDetails = {
  "Edxplor College Portal": {
    technologies: ["Next.js", "React", "Tailwind CSS"],
    status: "Prototype",
  },
  "Lasata Department Store": {
    technologies: ["Next.js", "React", "Web Development"],
    status: "Live",
  },
  "Shreengar Makeup Studio": {
    technologies: ["React", "Next.js", "Responsive Design"],
    status: "In Development",
  },
  "NexaSupport AI Chatbot": {
    technologies: ["Python", "FastAPI", "Gemini AI", "Qdrant", "RAG"],
    status: "Demo",
  },
  "Predictra Intelligent Analytics": {
    technologies: ["React", "TypeScript", "Go", "Python", "Scikit-learn"],
    status: "In Development",
  },
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = data.projects || [];

  const visibleCategories =
    activeCategory === "All"
      ? categories
      : categories.filter((category) => category.title === activeCategory);

  return (
    <section
      id="projects"
      className="relative px-5 py-24 text-white tablet:px-10 laptop:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Portfolio
          </p>

          <h2 className="text-4xl font-bold tracking-tight tablet:text-5xl">
            Projects & <span className="text-blue-400">Work</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            A collection of projects showcasing my experience in frontend
            development, artificial intelligence, machine learning, and
            software engineering.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-14 flex flex-wrap gap-3">
          <button
            onClick={() => setActiveCategory("All")}
            className={`rounded-full border px-5 py-2.5 text-sm transition-all ${
              activeCategory === "All"
                ? "border-blue-400 bg-blue-500 text-white"
                : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-blue-400/50 hover:text-white"
            }`}
          >
            All Projects
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.title)}
              className={`rounded-full border px-5 py-2.5 text-sm transition-all ${
                activeCategory === category.title
                  ? "border-blue-400 bg-blue-500 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-blue-400/50 hover:text-white"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Category sections */}
        <div className="space-y-20">
          {visibleCategories.map((category) => {
            const details = categoryDetails[category.title] || {
              subtitle: "Selected projects and development work.",
              number: "03",
              icon: "◇",
            };

            return (
              <div key={category.id}>

                {/* Category title */}
                <div className="mb-8 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xl text-blue-400">
                    {details.icon}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-3">
                      <span className="text-xs font-semibold tracking-widest text-blue-400">
                        {details.number}
                      </span>
                      <span className="h-px w-10 bg-blue-400/40" />
                    </div>

                    <h3 className="text-2xl font-bold tablet:text-3xl">
                      {category.title}
                    </h3>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                      {details.subtitle}
                    </p>
                  </div>
                </div>

                {/* Project grid */}
                <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2 laptop:grid-cols-3">
                  {(category.works || []).map((project) => {
                    const info = projectDetails[project.title] || {};
                    const image = project.images?.[0];

                    return (
                      <article
                        key={project.id}
                        className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1d3a]/80 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.12)]"
                      >
                        {/* Project image */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#10264a]">
                          {image && (
                            <img
                              src={image}
                              alt={project.title}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-[#06142f]/60 to-transparent opacity-70" />

                          {info.status && (
                            <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#06142f]/80 px-3 py-1 text-xs text-blue-200 backdrop-blur">
                              {info.status}
                            </span>
                          )}
                        </div>

                        {/* Project content */}
                        <div className="p-6">
                          <h4 className="text-lg font-semibold transition-colors group-hover:text-blue-400">
                            {project.title}
                          </h4>

                          <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">
                            {project.description}
                          </p>

                          {/* Technologies */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {(info.technologies || []).map((technology) => (
                              <span
                                key={technology}
                                className="rounded-md border border-blue-400/10 bg-blue-400/[0.07] px-2.5 py-1 text-xs text-blue-200"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          {/* Project link */}
                          {project.url && (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-all hover:gap-3 hover:text-blue-300"
                            >
                              View Project
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
