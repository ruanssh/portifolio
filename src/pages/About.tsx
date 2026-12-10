import {
  ChevronRight,
  Cpu,
  Layers,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/layout/Reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

// Follows the order of `about.highlights`: full stack, end to end, AI, infra.
const icons: LucideIcon[] = [Layers, Workflow, Cpu, Server];

export function About() {
  const { t } = useLanguage();
  const career = t.about.growth
    .map((step) => `${step.label} ${step.year}`)
    .join("  →  ");
  const facts = [...t.about.facts, { label: t.about.careerLabel, value: career }];

  return (
    <Section id="about">
      <Container>
        <Reveal>
          <p className="mb-10 text-sm font-semibold text-ink-3 md:text-base">
            {t.about.title}
          </p>
        </Reveal>

        {/* Introduction */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <div className="glass group overflow-hidden rounded-[28px] p-1.5">
              <img
                src="/ruan-pereira.png"
                alt="Ruan Pereira"
                className="aspect-[4/5] w-full rounded-[22px] object-cover object-top transition-transform duration-1000 group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <h2 className="text-5xl tracking-[-0.04em] text-ink md:text-7xl">
                {t.about.hi}
              </h2>
              <div className="mt-6 space-y-4 text-xl leading-relaxed text-ink-2">
                {t.about.intro.map((paragraph, i) => (
                  <p key={paragraph} className={i === 0 ? "text-ink" : ""}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-6 py-3.5"
                  >
                    <dt className="shrink-0 text-sm text-ink-3">{fact.label}</dt>
                    <dd className="whitespace-pre-wrap text-right text-[15px] text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button asChild size="lg">
                  <a href="mailto:ruanpinheiro762@gmail.com">
                    {t.about.getInTouch}
                  </a>
                </Button>
                <a
                  href="https://www.linkedin.com/in/ruanppereira/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center text-[17px] text-ink transition-colors hover:text-ink-2"
                >
                  LinkedIn
                  <ChevronRight className="ml-0.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://github.com/ruanssh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center text-[17px] text-ink transition-colors hover:text-ink-2"
                >
                  GitHub
                  <ChevronRight className="ml-0.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* What I bring: compact strip */}
        <Reveal className="mt-20 md:mt-24">
          <h3 className="mb-8 text-2xl tracking-[-0.025em] text-ink md:text-3xl">
            {t.about.bringTitle}
          </h3>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.highlights.map((item, i) => {
            const Icon = icons[i] ?? Layers;
            return (
              <Reveal
                key={item.title}
                delay={i * 0.06}
                className="glass glass-hover rounded-[22px] p-7"
              >
                <span className="glass-inner mb-6 flex h-11 w-11 items-center justify-center rounded-xl">
                  <Icon strokeWidth={1.6} className="h-5 w-5 text-[#a9d2ec]" />
                </span>
                <h4 className="mb-2 text-lg tracking-[-0.02em] text-ink">
                  {item.title}
                </h4>
                <p className="text-[15px] leading-relaxed text-ink-2">
                  {item.text}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
