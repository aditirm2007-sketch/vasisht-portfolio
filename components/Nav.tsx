"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="w-full grid grid-cols-[1fr_auto_1fr] items-center px-6 sm:px-10 py-3">
      <Link
        href="/"
        className="justify-self-start flex items-center gap-2 rounded-full border border-black/15 pl-3 pr-4 py-2 font-bold text-sm tracking-tight leading-none"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-black" />
        <span>VB</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8 rounded-full border border-black/15 px-8 py-3">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`leading-none text-sm transition-colors ${
                active ? "font-semibold text-black" : "text-black/70 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="justify-self-end flex items-center gap-2 rounded-full border border-black/15 pl-5 pr-2 py-2">
        <a href="mailto:vasishtadbhat@gmail.com" className="text-sm font-medium leading-none">
          vasishtadbhat@gmail.com
        </a>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText("vasishtadbhat@gmail.com")}
          className="rounded-full bg-black text-white text-xs font-semibold px-4 py-2 leading-none hover:bg-black/80 transition-colors"
        >
          Copy
        </button>
      </div>
    </header>
  );
}
