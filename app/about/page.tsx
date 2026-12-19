import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import ArrowUpRight from "@/components/ArrowUpRight";

// TODO(Vasisht): adjust these to your real skills.
const skills = [
  {
    heading: "Design",
    items: ["Figma", "Design Systems", "Prototyping"],
  },
  {
    heading: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];

// TODO(Vasisht): adjust these to your real numbers.
const stats = [
  { value: "1", label: "Company shipped end-to-end" },
  { value: "2", label: "Projects designed & built" },
  { value: "1", label: "Person doing design + code" },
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
            I design interfaces, then build them myself.
          </h1>
          <p className="mt-6 text-black/60 leading-relaxed">
            I&apos;m Vasisht — a freelance web designer and developer based in Bengaluru. I work end to
            end on a site: research, wireframes and a visual system first, then the frontend build that
            actually ships it. ALUFAB is a real company I&apos;ve designed and built a digital presence
            for, from the public-facing site down to the internal tools their team uses every day.
          </p>
          <p className="mt-4 text-black/60 leading-relaxed">
            I like projects where the design decision and the engineering constraint are the same
            conversation — where knowing how something will be built changes how it should look, and vice
            versa.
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
