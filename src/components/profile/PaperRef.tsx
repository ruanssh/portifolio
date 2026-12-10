import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICE = "#a9d2ec";

/**
 * Inline reference to a publication: hover (or tap) opens a small card with
 * the paper and a link straight to it.
 */
export function PaperRef({ label, index = 0 }: { label: string; index?: number }) {
  const { t } = useLanguage();
  const paper = t.publications.items[index];
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!paper) return <>{label}</>;

  return (
    <span
      ref={root}
      className="relative inline"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-baseline gap-1 font-medium underline decoration-dotted decoration-1 underline-offset-4 transition-opacity hover:opacity-80"
        style={{ color: ICE }}
      >
        {label}
        <FileText className="h-3.5 w-3.5 self-center" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full left-0 z-30 block w-[min(340px,80vw)] pb-2"
          >
            <span
              className="block rounded-2xl border border-white/10 p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
              style={{ background: "#1c1c1e" }}
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: ICE }}>
                {t.publications.role} · {paper.date}
              </span>
              <span className="mt-2 line-clamp-3 text-sm font-medium leading-snug text-ink">
                {paper.title}
              </span>
              <span className="mt-1 block text-xs text-ink-3">{paper.venue}</span>
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-opacity hover:opacity-85"
              >
                {t.publications.read}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
