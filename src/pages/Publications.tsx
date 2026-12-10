import { ArrowUpRight, FileText } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/layout/Reveal";
import { useLanguage } from "@/context/LanguageContext";

const ICE = "#a9d2ec";

export function Publications() {
  const { t } = useLanguage();
  const pub = t.publications;

  return (
    <Section id="publications">
      <Container>
        <SectionHeader
          eyebrow={t.nav.publications}
          title={pub.title}
          subtitle={pub.subtitle}
        />

        {pub.items.map((item) => (
          <Reveal key={item.doi}>
            <article className="glass rounded-[28px] p-6 md:p-10">
              {/* Venue line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-3">
                <span className="glass-inner flex h-9 w-9 items-center justify-center rounded-xl">
                  <FileText className="h-4 w-4" style={{ color: ICE }} />
                </span>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ color: ICE, background: "rgba(169,210,236,0.1)" }}
                >
                  {pub.role}
                </span>
                <span>{item.venue}</span>
                <span aria-hidden>·</span>
                <span>{item.date}</span>
              </div>

              <h3 className="mt-6 max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[32px]">
                {item.title}
              </h3>

              <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-2">
                {item.summary}
              </p>

              {/* Results */}
              <dl className="mt-8 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                {item.metrics.map((m) => (
                  <div key={m.label} className="glass-inner rounded-2xl p-5">
                    <dt className="sr-only">{m.label}</dt>
                    <dd>
                      <span className="block text-2xl font-semibold tracking-[-0.02em] text-ink md:text-[28px]">
                        {m.value}
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-ink-3">
                        {m.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-ink-3">{item.stack}</p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-ink-3">DOI {item.doi}</span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
                  >
                    {pub.read}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </Section>
  );
}
