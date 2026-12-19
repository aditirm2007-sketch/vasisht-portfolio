import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ArrowUpRight from "@/components/ArrowUpRight";

export default function Contact() {
  return (
    <div className="flex-1 flex flex-col">
      <Nav />

      <main className="max-w-5xl w-full mx-auto px-6 sm:px-10 flex-1">
        <section className="pt-6 sm:pt-10 pb-24 max-w-2xl">
          <div className="flex items-center gap-3 text-black/50">
            <span className="w-6 h-px bg-black/30" />
            <span className="text-xs font-mono uppercase tracking-widest">Contact</span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Let&apos;s talk.
          </h1>
          <p className="mt-6 text-black/60 leading-relaxed">
            Have something that needs building, or just want to talk engineering? Reach out by email or
            phone.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:vasishtadbhat@gmail.com"
              className="group inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-2 py-2 text-sm font-medium hover:bg-black/80 transition-colors"
            >
              vasishtadbhat@gmail.com
              <span className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight />
              </span>
            </a>
            <a
              href="tel:+916361938904"
              className="group inline-flex items-center gap-3 border border-black/15 rounded-full pl-6 pr-2 py-2 text-sm font-medium hover:bg-black/5 transition-colors"
            >
              +91 63619 38904
              <span className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight />
              </span>
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-black/10 pt-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2">Location</p>
              <p className="text-sm text-black/70">Bengaluru, India</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-black/40 mb-2">Availability</p>
              <p className="text-sm text-black/70">Open to freelance & collaborations</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
