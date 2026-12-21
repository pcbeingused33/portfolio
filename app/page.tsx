import Link from "next/link";

const CV_EN =
  "https://raw.githubusercontent.com/pcbeingused33/cv/main/Alex_Castillo_Gonzalez_Software_Developer_1-page.pdf";
const CV_ES =
  "https://raw.githubusercontent.com/pcbeingused33/cv/main/Alex_Castillo_Gonzalez_Desarrollador_1-pagina_ES.pdf";

type Project = {
  name: string;
  description: string;
  detail?: string;
  stack: string[];
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: "Weather-Aware Truck Routing",
    description:
      "Recommends the safest of three truck routes using the forecast for the hour the truck reaches each point.",
    detail:
      "When the free weather service limits the server, the browser fetches the forecast instead, so the app keeps working.",
    stack: ["React", "TypeScript", "Django", "Docker", "pytest"],
    github: "https://github.com/pcbeingused33/weather-truck-routing",
    demo: "https://weather-truck-routing-p4iz.onrender.com",
  },
  {
    name: "Docs Lite",
    description: "A document editor with file import and sharing by role.",
    detail:
      "Permissions are checked on the server. If two people edit at once, the second is asked what to do instead of overwriting the first.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Vitest"],
    github: "https://github.com/pcbeingused33/docs-lite",
    demo: "https://docs-lite-mc84.onrender.com",
  },
  {
    name: "Business Ops Agent",
    description:
      "Lets an AI assistant check a small business's catalog, stock and bookings, and prepare quotes and orders.",
    detail:
      "The business rules live in the server, so the assistant asks for a price instead of making one up.",
    stack: ["Python", "MCP", "AWS Lambda", "DynamoDB", "Terraform"],
    github: "https://github.com/pcbeingused33/mcp-business-agent",
  },
  {
    name: "tanda",
    description: "Coordinates several AI coding agents around one shared queue.",
    detail: "A separate agent re-tests new fixes, and anything unclear waits for a person.",
    stack: ["Python", "SQLite"],
    github: "https://github.com/pcbeingused33/tanda",
  },
  {
    name: "llm-drift-lint",
    description:
      "Finds calls to AI models that will break because the provider changed or retired a model.",
    detail: "Its rules come from real bugs.",
    stack: ["Python", "Static analysis", "pytest"],
    github: "https://github.com/pcbeingused33/llm-drift-lint",
  },
];

const jobs = [
  {
    when: "Aug – Nov 2022",
    title: "Fullstack Developer (paid internship)",
    where: "TECNOBIT (Grupo Oesía), Spain",
    points: [
      "Added features to an internal Rails application in a team of five.",
      "Wrote Ruby routines that moved data from JSON files and the Jira API into PostgreSQL.",
      "Built forms, multi-step validation and views that change with the user's role.",
    ],
  },
  {
    when: "Oct 2022",
    title: "Part-time Programming Teacher",
    where: "Le Wagon, remote",
    points: [
      "Taught Ruby, SQL, JavaScript and Rails to bootcamp students and helped them debug their code.",
    ],
  },
  {
    when: "2023 – Jul 2026",
    title: "Manager, then founder",
    where: "Family churro business, Spain and Toronto",
    points: [
      "Ran the family business in Spain, then opened and operated my own shop in Toronto until it closed. Built its website and an AI chat widget.",
    ],
  },
  {
    when: "2022",
    title: "Fullstack Web Development bootcamp",
    where: "Le Wagon",
    points: ["Followed by self-study with LaunchSchool, 2022 – 2025."],
  },
];

const merges = [
  {
    label: "Tailscale #22118",
    url: "https://github.com/tailscale/tailscale/pull/22118",
    what: "Opening a nested folder led to a 404 page. The redirect now keeps the full path.",
  },
  {
    label: "LiteLLM #44795",
    url: "https://github.com/BerriAI/litellm/pull/44795",
    what: "Streamed calls were billed less than normal ones. Both now use the same regional price.",
  },
  {
    label: "PostHog #1091",
    url: "https://github.com/PostHog/posthog-python/pull/1091",
    what: "Some AI tool calls were missing from analytics. They are now recorded.",
  },
];

const buttonDark =
  "inline-flex items-center justify-center px-6 py-3 bg-stone-900 text-stone-50 rounded-full text-sm font-medium hover:bg-orange-800 transition-colors";
const buttonLight =
  "inline-flex items-center justify-center px-6 py-3 border border-stone-300 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors";
const textLink =
  "underline decoration-stone-300 underline-offset-4 hover:decoration-orange-700 transition-colors";

export default function Home() {
  return (
    <main className="grain min-h-screen relative">
      <nav
        aria-label="Main"
        className="max-w-5xl mx-auto px-6 md:px-10 pt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm"
      >
        <span className="font-medium">Alex Castillo González</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-stone-600">
          <a href="#projects" className="hover:text-stone-900 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-stone-900 transition-colors">Experience</a>
          <a href="#open-source" className="hover:text-stone-900 transition-colors">Open source</a>
          <a href="#contact" className="hover:text-stone-900 transition-colors">Contact</a>
        </div>
      </nav>

      <section className="max-w-5xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight">
          Junior full-stack developer
        </h1>
        <p className="mt-8 text-lg md:text-xl text-stone-600 max-w-2xl leading-relaxed">
          I&apos;m Alex. I build and deploy web applications with Python, TypeScript, React and Ruby
          on Rails.
        </p>
        <p className="mt-4 text-lg md:text-xl text-stone-800 max-w-2xl leading-relaxed">
          Looking for an internship, trainee or junior role. Remote or in Santo Domingo, available
          immediately.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className={buttonDark}>See projects</a>
          <a href={CV_EN} target="_blank" rel="noreferrer" className={buttonLight}>CV (PDF)</a>
          <a href={CV_ES} target="_blank" rel="noreferrer" className={buttonLight} lang="es">
            CV en español (PDF)
          </a>
        </div>
      </section>

      <section id="projects" className="border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">Projects</h2>
          <p className="mt-3 text-stone-600">
            Built with Claude Code. The demos run on free hosting, so the first load can take about a
            minute.
          </p>
          <div className="mt-10 space-y-px bg-stone-200 border-y border-stone-200">
            {projects.map((p) => (
              <article
                key={p.name}
                className="bg-stone-50 py-8 grid md:grid-cols-[1fr_auto] gap-5 md:gap-10 items-start"
              >
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl leading-tight">{p.name}</h3>
                  <p className="mt-3 text-stone-800 leading-relaxed max-w-2xl">{p.description}</p>
                  {p.detail && (
                    <p className="mt-2 text-stone-600 leading-relaxed max-w-2xl">{p.detail}</p>
                  )}
                  <p className="mt-4 font-mono text-xs text-stone-600">{p.stack.join(" · ")}</p>
                </div>
                <div className="flex gap-3 text-sm">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.name}: live demo`}
                      className="px-4 py-2 bg-orange-800 text-stone-50 rounded-full hover:bg-orange-900 transition-colors whitespace-nowrap"
                    >
                      Live demo
                    </a>
                  )}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name}: code on GitHub`}
                    className="px-4 py-2 border border-stone-300 rounded-full hover:bg-stone-100 transition-colors whitespace-nowrap"
                  >
                    Code
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">Experience and education</h2>
          <div className="mt-10 space-y-10">
            {jobs.map((j) => (
              <article key={j.title} className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-10">
                <p className="font-mono text-xs text-stone-600 pt-1.5">{j.when}</p>
                <div>
                  <h3 className="text-lg font-medium">{j.title}</h3>
                  <p className="text-stone-600">{j.where}</p>
                  <ul className="mt-3 space-y-1.5 text-stone-700 leading-relaxed max-w-2xl">
                    {j.points.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="open-source" className="border-t border-stone-200 bg-stone-100">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">
            Pull requests merged into projects people use
          </h2>
          <ul className="mt-10 space-y-6">
            {merges.map((m) => (
              <li key={m.url} className="grid md:grid-cols-[180px_1fr] gap-1 md:gap-10">
                <a href={m.url} target="_blank" rel="noreferrer" className={`font-medium ${textLink}`}>
                  {m.label}
                </a>
                <span className="text-stone-700 leading-relaxed max-w-2xl">{m.what}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-14 text-lg font-medium">How I work with AI</h3>
          <p className="mt-3 text-stone-700 leading-relaxed max-w-2xl">
            I build with Claude Code. In open source, AI agents find bugs and write most of the code. I
            choose the projects, set the rules and handle what the agents escalate. That is how more
            than 4,300 pull requests have been merged since August 2026. AI use is disclosed.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <a href="/merge-log" className={textLink}>See every merged pull request</a>
            <Link href="/writing/haystack-async-concurrency" className={textLink}>
              Article: four concurrency bugs in Haystack
            </Link>
            <Link href="/writing/to-dict-audit" className={textLink}>
              Article: settings lost when saving a pipeline
            </Link>
          </p>
        </div>
      </section>

      <section id="contact" className="border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">Contact</h2>
          <p className="mt-6 text-lg">
            <a href="mailto:alex.castillog33@gmail.com" className={textLink}>
              alex.castillog33@gmail.com
            </a>
          </p>
          <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <a
              href="https://www.linkedin.com/in/alexcastillogonzalez"
              target="_blank"
              rel="noreferrer"
              className={textLink}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/pcbeingused33"
              target="_blank"
              rel="noreferrer"
              className={textLink}
            >
              GitHub
            </a>
          </p>
          <p className="mt-6 text-stone-600">
            Santo Domingo, Dominican Republic (UTC−4). Spanish and Catalan native, professional English.
          </p>
        </div>
      </section>
    </main>
  );
}
