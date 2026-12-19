"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects, type Project } from "@/lib/projects";

const companyBlurbs: Record<string, string> = {
  ALUFAB: "Two projects — a landing page and an ERP for the same team.",
};

const categoryCounts = projects.reduce<Record<string, number>>((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1;
  return acc;
}, {});

const TILT_RANGE = 5; // degrees — keep it subtle, not a full 3D flip

function ProjectCard({ project, roomy }: { project: Project; roomy?: boolean }) {
  const dark = project.theme === "dark";
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * TILT_RANGE * 2;
    const rotateY = (px - 0.5) * TILT_RANGE * 2;
    card.style.transition = "transform 0.1s ease-out";
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <Link
      ref={cardRef}
      href={`/work/${project.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group flex flex-col justify-center transition-colors will-change-transform ${roomy ? "p-8 sm:p-12" : "p-5 sm:p-6"} ${
        dark ? "bg-[#111111] text-white hover:bg-black" : "bg-[#f4f3f1] text-black hover:bg-[#ececea]"
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-sm font-bold tracking-tight">{project.number}</span>
        <span className={`text-[10px] font-mono uppercase tracking-widest ${dark ? "text-white/50" : "text-black/50"}`}>
          {project.category}
        </span>
      </div>

      <p className={`font-serif italic mb-4 ${roomy ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>{project.title}</p>

      <div
        className={`relative w-full aspect-[16/10] rounded-sm overflow-hidden border ${
          dark ? "border-white/10" : "border-black/10"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.company} ${project.title}`}
          fill
          className="object-cover object-top grayscale"
        />
      </div>

      <span
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-transform group-hover:translate-x-0.5 ${
          dark ? "text-white/70 group-hover:text-white" : "text-black/70 group-hover:text-black"
        }`}
      >
        View project →
      </span>
    </Link>
  );
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory ? projects.filter((p) => p.category === activeCategory) : projects;

  const groups = [
    { company: "ALUFAB", items: filtered.filter((p) => p.company === "ALUFAB") },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="flex-1 flex flex-col">
      <Nav />

      <main className="max-w-6xl w-full mx-auto px-6 sm:px-10 flex-1">
        <section className="pt-6 sm:pt-10 pb-12 flex items-start justify-between gap-8 flex-wrap">
          <div>
            <div className="flex items-center gap-3 text-black/50">
              <span className="w-6 h-px bg-black/30" />
              <span className="text-xs font-mono uppercase tracking-widest">Projects</span>
            </div>
            <h1 className="mt-4 text-xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              See the highlights of my work.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`rounded-full text-xs font-medium px-4 py-2 transition-colors ${
                activeCategory === null
                  ? "bg-black text-white"
                  : "border border-black/15 text-black/60 hover:border-black/30"
              }`}
            >
              All · {projects.length}
            </button>
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full text-xs font-medium px-4 py-2 transition-colors ${
                  activeCategory === cat
                    ? "bg-black text-white"
                    : "border border-black/15 text-black/60 hover:border-black/30"
                }`}
              >
                {cat} · {count}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-24">
          {groups.map((group, gi) => (
            <div key={group.company}>
              {gi > 0 && <div className="border-t border-black/10 my-16" />}

              <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-10">
                <div>
                  <h2 className="font-serif text-4xl font-bold leading-none mb-3">{group.company}</h2>
                  <p className="text-sm text-black/60 leading-relaxed max-w-[220px]">
                    {companyBlurbs[group.company]}
                  </p>
                </div>

                {group.items.length === 3 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_1fr] gap-px bg-black/10">
                    <ProjectCard project={group.items[0]} roomy />
                    <div className="grid grid-cols-1 gap-px">
                      <ProjectCard project={group.items[1]} />
                      <ProjectCard project={group.items[2]} />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10">
                    {group.items.map((p) => (
                      <ProjectCard key={p.slug} project={p} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
