import Image from "next/image";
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

          <div className="shrink-0 min-h-[17vh] flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-xl sm:text-4xl font-semibold tracking-tight leading-tight">
              <span className="text-black">I design interfaces,</span>
              <br />
              <span className="text-black/40">and build what&rsquo;s next.</span>
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm font-mono uppercase tracking-widest text-black/60">
              Vasisht DB — Freelance Web Designer&nbsp;&nbsp;·&nbsp;&nbsp;Developer
            </p>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center pt-[clamp(4px,1vh,10px)] pb-[clamp(16px,4vh,32px)]">
            <div className="relative h-full aspect-[1086/908]">
              <Image
                src="/portrait.png"
                alt="Vasisht DB"
                fill
                priority
                className="object-contain grayscale"
                style={{
                  maskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 90%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 80%, transparent 90%)",
                }}
              />
              <Image
                src="/portrait.png"
                alt=""
                aria-hidden
                fill
                className="object-contain grayscale pointer-events-none"
                style={{
                  filter: "blur(4px)",
                  maskImage: "linear-gradient(to bottom, transparent 76%, black 86%, black 94%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 76%, black 86%, black 94%, transparent 100%)",
                }}
              />
              <Image
                src="/portrait.png"
                alt=""
                aria-hidden
                fill
                className="object-contain grayscale pointer-events-none"
                style={{
                  filter: "blur(12px)",
                  maskImage: "linear-gradient(to bottom, transparent 90%, black 97%, transparent 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, transparent 90%, black 97%, transparent 100%)",
                }}
              />

              <Link
                href="/work"
                className="group absolute left-1/2 bottom-[8%] -translate-x-1/2 inline-flex items-center gap-3 bg-black text-white rounded-full pl-6 pr-2 py-2 text-sm font-medium hover:bg-black/80 transition-colors whitespace-nowrap"
              >
                View Work
                <span className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <ArrowUpRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <Footer />
      </div>
    </div>
  );
}
