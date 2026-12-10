import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/layout/Reveal";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export function Technologies() {
  const { t } = useLanguage();

  return (
    <Section id="technologies">
      <Container>
        <SectionHeader
          eyebrow={t.nav.technologies}
          title={t.technologies.title}
          subtitle={t.technologies.subtitle}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.technologies.groups.map((group, i) => {
            return (
              <Reveal
                key={group.label}
                delay={(i % 3) * 0.08}
                className={cn(
                  "glass glass-hover rounded-[28px] p-8 md:p-10",
                  i === 0 && "md:col-span-2 md:row-span-2",
                  i === t.technologies.groups.length - 1 && "md:col-span-3",
                )}
              >
                <p className="mb-6 text-sm font-semibold text-ink-3">
                  {group.label}
                </p>
                <ul
                  className={cn(
                    "flex flex-wrap gap-x-6 gap-y-2 font-semibold tracking-[-0.02em] text-ink",
                    i === 0 ? "text-3xl md:text-4xl" : "text-2xl",
                  )}
                >
                  {group.items.map((tech) => (
                    <li key={tech.name}>{tech.name}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
