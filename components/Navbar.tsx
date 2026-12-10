"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { NAV_LINKS } from "@/lib/config";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "bg-white/85 shadow-[0_1px_0_rgba(13,27,42,.06)] backdrop-blur-lg" : ""}`}>
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${active === l.href ? "bg-brand-soft text-brand" : "text-ink/65 hover:text-ink"
                  }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        {/* <div className="hidden md:block">
          <Button>Pesan via WhatsApp</Button>
        </div> */}
        <button
          className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-ink/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <div className="space-y-1 border-t border-ink/5 px-5 pb-6 pt-3 md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-medium hover:bg-mist"
            >
              {l.label}
            </a>
          ))}
          <Button className="mt-3 w-full">Pesan via WhatsApp</Button>
        </div>
      )}
    </header>
  );
}
