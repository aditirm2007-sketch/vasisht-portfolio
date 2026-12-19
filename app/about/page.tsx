import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import ArrowUpRight from "@/components/ArrowUpRight";

const stats = [
  { value: "3", label: "Companies worked at" },
  { value: "3", label: "AI agents & tools built" },
  { value: "2+", label: "Years of experience" },
];

const experience = [
  {
    role: "Software Engineer",
    company: "August Innovate",
    period: "May 2026 — Present",
    summary:
      "Building an AI-driven accounts payable and receivable automation platform — document intake, LLM-based extraction, three-way match, configurable approval chains, and bi-directional ERP sync with SAP, ERPNext and Tally.",
  },
  {
    role: "Software Engineer — Automation & Developer Productivity",
    company: "Cisco Systems, Splunk AppDynamics",
    period: "Apr 2025 — May 2026",
    summary:
      "Built a Playwright (Java) UI automation framework for the AppDynamics observability platform, including an AI-driven self-healing locator framework and CI/CD-integrated test infrastructure.",
  },
  {
    role: "Software Engineer Intern",
    company: "Langoor Digital (Unilever Projects)",
    period: "Oct 2024 — Apr 2025",
    summary:
      "Built and maintained features for Knorr using Next.js, article pages for What's for Dinner using AEM, and the Dove website using plain HTML and JavaScript.",
  },
];

const skills = [
  {
    heading: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    heading: "Frameworks & Libraries",
    items: ["React", "Next.js", "Node.js", "FastAPI", "Redux Toolkit", "LangChain", "LangGraph", "OpenAI SDK"],
  },
  {
    heading: "AI & LLM",
    items: ["RAG", "Tool Calling", "Context Engineering", "LLM-as-a-Judge", "Guardrails"],
  },
  {
    heading: "Backend & Infrastructure",
    items: ["Kafka", "Celery", "Redis", "MongoDB", "WebSockets", "Docker"],
  },
  {
    heading: "Tools",
    items: ["Git/GitHub", "Postman", "Figma", "Jira", "Playwright", "Selenium", "n8n"],
  },
];

export default function About() {
  return (
    <div className="flex-1 flex flex-col">
      <Nav />

      <main className="max-w-5xl w-full mx-auto px-6 sm:px-10 flex-1">
        <section className="pt-6 sm:pt-10 pb-16 max-w-2xl">
          <div className="flex items-center gap-3 text-black/50">
            <span className="w-6 h-px bg-black/30" />
            <span className="text-xs font-mono uppercase tracking-widest">About</span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            I build backend systems, then ship them end to end.
          </h1>
          <p className="mt-6 text-black/60 leading-relaxed">
            I&apos;m Vasisht — a software engineer based in Bengaluru, currently building an AI-driven
            accounts payable and receivable automation platform at August Innovate: document intake, LLM
            extraction against registered schemas, validation, and ERP sync with SAP, ERPNext and Tally.
          </p>
          <p className="mt-4 text-black/60 leading-relaxed">
            Before that I worked on automation and developer productivity at Cisco&apos;s Splunk AppDynamics,
            and started out building frontend features for Unilever brands at Langoor Digital. ALUFAB is a
            freelance web project I&apos;ve designed and built end to end, from the public-facing site down
            to the internal tools their team uses every day.
          </p>
        </section>

        <section className="mb-16 grid grid-cols-3 gap-6 max-w-2xl border-t border-b border-black/10 py-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl sm:text-4xl font-serif font-bold">{s.value}</p>
              <p className="mt-1 text-xs text-black/50 leading-snug">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="mb-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-6">Experience</h2>
          <div className="flex flex-col gap-8">
            {experience.map((job) => (
              <div key={job.company} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-2 sm:gap-8">
                <div>
                  <p className="font-serif text-lg font-bold">{job.role}</p>
                  <p className="text-sm text-black/50">{job.company}</p>
                  <p className="text-xs text-black/40 mt-1">{job.period}</p>
                </div>
                <p className="text-sm text-black/70 leading-relaxed">{job.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-6">Tech Stack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((group) => (
              <div key={group.heading}>
                <h3 className="font-serif text-xl font-bold mb-3">{group.heading}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-black/15 px-3 py-1.5 text-sm font-medium text-black/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20 flex items-center justify-between border-t border-black/10 pt-8">
          <Link href="/work" className="text-sm text-black/50 hover:text-black transition-colors">
            View my work →
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-2 py-2 text-sm font-medium hover:bg-black/80 transition-colors"
          >
            Get in touch
            <span className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              <ArrowUpRight />
            </span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
