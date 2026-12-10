import { useState } from "react";
import { Check, ChevronRight, Copy, Download } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/layout/Reveal";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "ruanpinheiro762@gmail.com";

export function Contact() {
  const { t, language } = useLanguage();
  // Résumé follows the language the visitor is reading the site in.
  const cvHref = `/cv/ruan-pereira-cv-${language}.pdf`;
  const cvName = `Ruan-Pereira-CV-${language.toUpperCase()}.pdf`;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <Section id="contact" className="text-center">
      <Container>
        <Reveal>
          <h2 className="text-[clamp(3rem,9vw,6.5rem)] tracking-[-0.045em] text-ink">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-xl leading-snug text-ink-2 md:text-2xl">
            {t.contact.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-col items-center gap-6">
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center break-all text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-ink-2 md:text-4xl"
          >
            {EMAIL}
            <ChevronRight className="ml-1 h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 md:h-8 md:w-8" />
          </a>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={cvHref}
              download={cvName}
              className="flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[15px] text-canvas transition-colors duration-300 hover:bg-white"
            >
              <Download className="h-4 w-4" />
              {t.contact.downloadCv}
            </a>
            <button
              type="button"
              onClick={copy}
              className="flex h-11 cursor-pointer items-center gap-2 glass glass-hover rounded-full px-5 text-[15px] text-ink-2 hover:text-ink"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </div>
          <div className="mt-4 flex items-center gap-8">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/ruanppereira/" },
              { label: "GitHub", href: "https://github.com/ruanssh" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center text-[17px] text-ink transition-colors hover:text-ink-2"
              >
                {link.label}
                <ChevronRight className="ml-0.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
