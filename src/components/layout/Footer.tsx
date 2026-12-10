import { Container } from "./Container";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { label: "GitHub", href: "https://github.com/ruanssh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ruanppereira/" },
    { label: t.footer.contact, href: "mailto:ruanpinheiro762@gmail.com" },
  ];

  return (
    <footer className="border-t border-white/[0.06] bg-black/30 backdrop-blur-xl">
      <Container>
        <div className="flex flex-col gap-4 py-6 text-xs text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>
            Copyright © {year} Ruan Pereira. {t.footer.rights}
          </p>
          <nav className="flex items-center">
            {links.map((link, i) => (
              <span key={link.href} className="flex items-center">
                {i > 0 && <span className="mx-3 h-3 w-px bg-line-strong" />}
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink-2"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
