
const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Languages used to build applications and intelligent systems.",
    icon: "⌘",
    skills: ["Python", "JavaScript", "TypeScript", "Go"],
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description: "Building predictive models and AI-powered applications.",
    icon: "✳",
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "LLMs",
      "RAG",
      "LangChain",
      "Gemini AI",
    ],
  },
  {
    number: "03",
    title: "Frontend Development",
    description: "Creating responsive, interactive user experiences.",
    icon: "◈",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    number: "04",
    title: "Backend Development",
    description: "Developing APIs, business logic and backend services.",
    icon: "⌘",
    skills: ["FastAPI", "Node.js", "NestJS", "REST APIs"],
  },
  {
    number: "05",
    title: "Databases & Storage",
    description: "Managing application data and relational databases.",
    icon: "▤",
    skills: ["PostgreSQL", "Supabase", "SQL", "GORM"],
  },
  {
    number: "06",
    title: "Tools & DevOps",
    description: "Development workflows, deployment and infrastructure.",
    icon: "⚙",
    skills: ["Git", "GitHub", "Docker", "Vercel", "Render", "Postman"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section section-shell scroll-mt-28"
    >
      <div className="section-heading-row">
        <div>
          <p className="section-kicker">WHAT I WORK WITH</p>
          <h2 className="section-title">
            Technical <span>Expertise.</span>
          </h2>
          <p className="section-description">
            Technologies and tools I use to transform ideas into
            intelligent, scalable and practical digital solutions.
          </p>
        </div>

     
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <div className="skill-icon">{group.icon}</div>
              <span className="skill-number">{group.number}</span>
            </div>

            <h3>{group.title}</h3>

            <p className="skill-description">
              {group.description}
            </p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

            <div className="skill-card-glow" />
          </article>
        ))}
      </div>

      <div className="skills-bottom">
        <div>
          <span className="skills-bottom-label">MY APPROACH</span>
          <h3>Always learning. Always building.</h3>
        </div>
        <p>
          I continuously explore emerging technologies and apply
          what I learn through practical projects and real-world
          development.
        </p>
      </div>
    </section>
  );
}
