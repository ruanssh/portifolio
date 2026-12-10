import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { appleEase } from "@/lib/motion";
import { useLanguage } from "@/context/LanguageContext";

function LanguageToggle({ className }: { className?: string }) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className={cn("flex items-center gap-1 text-xs", className)}>
      {(["en", "pt"] as const).map((lang, i) => (
        <span key={lang} className="flex items-center gap-1">
          {i > 0 && <span className="text-ink-3">/</span>}
          <button
            onClick={() => language !== lang && toggleLanguage()}
            aria-pressed={language === lang}
            aria-label={lang === "en" ? "Switch to English" : "Mudar para português"}
            className={cn(
              "cursor-pointer uppercase transition-colors duration-300",
              language === lang ? "text-ink" : "text-ink-3 hover:text-ink-2",
            )}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.publications, href: "#publications" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.technologies, href: "#technologies" },
    { label: t.footer.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-colors duration-500",
          scrolled || isOpen
            ? "border-b border-white/[0.08] bg-black/70 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent",
        )}
      >
        <nav className="mx-auto flex h-12 max-w-[1080px] items-center justify-between px-6 md:px-8">
          <a
            href="#home"
            onClick={(e) => go(e, "#home")}
            className="text-sm font-semibold tracking-tight text-ink"
          >
            Ruan Pereira
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="text-xs text-ink-2 transition-colors duration-300 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-5 md:flex">
            <LanguageToggle />
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="rounded-full bg-ink px-3.5 py-1 text-xs text-canvas transition-colors duration-300 hover:bg-white"
            >
              {t.footer.contact}
            </a>
          </div>

          {/* Two-line hamburger morphing into an X */}
          <button
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={isOpen}
            className="relative -mr-2 flex h-10 w-10 cursor-pointer items-center justify-center md:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-4 bg-ink transition-transform duration-300",
                isOpen ? "rotate-45" : "-translate-y-[3px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4 bg-ink transition-transform duration-300",
                isOpen ? "-rotate-45" : "translate-y-[3px]",
              )}
            />
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-12 bottom-0 bg-black/95 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col px-10 pt-8">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.04 * i, ease: appleEase }}
                  className="py-2 text-3xl font-semibold tracking-tight text-ink"
                >
                  {item.label}
                </motion.a>
              ))}
              <LanguageToggle className="mt-8 text-sm" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
