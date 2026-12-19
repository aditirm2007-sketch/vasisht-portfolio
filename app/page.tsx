import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ArrowUpRight from "@/components/ArrowUpRight";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col bg-black">
      <div className="p-2 sm:p-3 h-[100svh]">
        <div className="relative h-full w-full rounded-[28px] border-[8px] sm:border-[10px] border-black bg-white overflow-hidden flex flex-col">
          <Nav />

          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-2xl sm:text-5xl font-semibold tracking-tight leading-tight">
              <span className="text-black">I build backend systems,</span>
              <br />
              <span className="text-black/40">and ship what&rsquo;s next.</span>
            </h1>
            <p className="mt-3 text-xs sm:text-sm font-mono uppercase tracking-widest text-black/60">
              Vasisht Bhat — Software Engineer
            </p>

            <Link
              href="/work"
              className="group mt-10 inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-2 py-2 text-sm font-medium hover:bg-black/80 transition-colors whitespace-nowrap"
            >
              View Work
              <span className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <ArrowUpRight />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <Footer />
      </div>
    </div>
  );
}
