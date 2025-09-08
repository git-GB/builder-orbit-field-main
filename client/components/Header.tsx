import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import LotusIcon from "@/components/icons/LotusIcon";

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export default function Header() {
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "ML">("EN");

  const linkCls =
    "text-sm font-medium text-foreground/90 hover:text-primary transition-colors";

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all",
        scrolled
          ? "backdrop-blur bg-background/70 border-b border-border/70 shadow-soft"
          : "bg-transparent",
      )}
    >
      <nav className="container flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <LotusIcon className="w-6 h-6" />
          <span className="font-display text-lg tracking-wide text-primary">
            Ayurveda Nirvana
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a className={linkCls} href="#treatments">
            Treatments
          </a>
          <a className={linkCls} href="#about">
            About
          </a>
          <a className={linkCls} href="#therapists">
            Therapists
          </a>
          <a className={linkCls} href="#packages">
            Packages
          </a>
          <a className={linkCls} href="#gallery">
            Gallery
          </a>
          <a className={linkCls} href="#contact">
            Contact
          </a>
          <div className="h-5 w-px bg-border" />
          <button
            onClick={() => setLang((l) => (l === "EN" ? "ML" : "EN"))}
            className="text-sm text-foreground/80 hover:text-primary"
            aria-label="Toggle language"
          >
            {lang === "EN" ? "മലയാളം | English" : "English | മലയാളം"}
          </button>
          <a href="#contact" className="btn-sage">
            Book Consultation
          </a>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-border"
          aria-label="Open menu"
        >
          <span>☰</span>
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <div className="container py-4 grid gap-3">
            <a
              onClick={() => setOpen(false)}
              className={linkCls}
              href="#treatments"
            >
              Treatments
            </a>
            <a onClick={() => setOpen(false)} className={linkCls} href="#about">
              About
            </a>
            <a
              onClick={() => setOpen(false)}
              className={linkCls}
              href="#therapists"
            >
              Therapists
            </a>
            <a
              onClick={() => setOpen(false)}
              className={linkCls}
              href="#packages"
            >
              Packages
            </a>
            <a
              onClick={() => setOpen(false)}
              className={linkCls}
              href="#gallery"
            >
              Gallery
            </a>
            <a
              onClick={() => setOpen(false)}
              className={linkCls}
              href="#contact"
            >
              Contact
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#contact"
              className="btn-sage mt-2"
            >
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
