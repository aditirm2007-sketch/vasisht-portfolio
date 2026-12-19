import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ArrowUpRight from "@/components/ArrowUpRight";
import UserFlowDiagram from "@/components/UserFlowDiagram";
import { projects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="flex-1 flex flex-col">
      <Nav />

      <main className="max-w-4xl w-full mx-auto px-6 sm:px-10 flex-1">
        <section className="pt-6 sm:pt-10 pb-10">
          <Link href="/work" className="text-sm text-black/50 hover:text-black transition-colors">
            ← Back to Work
          </Link>

          <div className="mt-6 flex items-start justify-between gap-6 flex-wrap">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-black/50">
                {project.company} · {project.category}
              </p>
              <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">{project.title}</h1>
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-black/15 rounded-full pl-4 pr-2 py-2 text-sm font-medium hover:bg-black/5 transition-colors shrink-0"
              >
                Visit live site
                <span className="h-6 w-6 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </a>
            )}
          </div>
        </section>

        <section className="mb-16">
          <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-black/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.3)]">
            <Image
              src={project.image}
              alt={`${project.company} ${project.title}`}
              fill
              priority
              className="object-cover object-top grayscale"
            />
          </div>
        </section>

        <section className="mb-16 max-w-2xl">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-3">Overview</h2>
          <p className="text-lg text-black/70 leading-relaxed">{project.overview}</p>
        </section>

        <section className="mb-16 grid grid-cols-1 sm:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4">Problems I Faced</h2>
            <div className="space-y-3">
              {project.problems.map((item, i) => (
                <div key={i} className="flex gap-3 border border-black/10 rounded-xl p-4">
                  <span className="shrink-0 h-5 w-5 rounded-full bg-black/5 text-[11px] font-bold flex items-center justify-center">
                    !
                  </span>
                  <p className="text-sm text-black/70 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4">Solutions</h2>
            <div className="space-y-3">
              {project.solutions.map((item, i) => (
                <div key={i} className="flex gap-3 border border-black/10 rounded-xl p-4">
                  <span className="shrink-0 h-5 w-5 rounded-full bg-black text-white text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-sm text-black/70 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16 max-w-2xl">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4">My Role</h2>
          <div className="flex flex-col gap-2.5">
            {project.role.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="shrink-0 h-1.5 w-1.5 rounded-full bg-black" />
                <p className="text-sm text-black/70">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4">Built With</h2>
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-medium text-black/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4">User Flow</h2>
          <UserFlowDiagram flow={project.flow} />
        </section>

        <section className="mb-20 max-w-2xl">
          <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-3">Outcome</h2>
          <p className="text-lg text-black/70 leading-relaxed">{project.outcome}</p>
        </section>

        <section className="mb-20 flex items-center justify-between border-t border-black/10 pt-8">
          <Link href="/work" className="text-sm text-black/50 hover:text-black transition-colors">
            ← All projects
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
