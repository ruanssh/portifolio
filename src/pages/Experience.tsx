import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/layout/Reveal";
import { PaperRef } from "@/components/profile/PaperRef";
import { useLanguage } from "@/context/LanguageContext";
import type { ExperienceCompany, Language } from "@/i18n/content";

const ICE = "#a9d2ec";

const units = {
  en: { y: ["yr", "yrs"], m: ["mo", "mos"] },
  pt: { y: ["ano", "anos"], m: ["mês", "meses"] },
} as const;

function duration(start: string, end: string | null, lang: Language) {
  const a = new Date(start + "-01");
  const b = end ? new Date(end + "-01") : new Date();
  const total = Math.max(
    1,
    (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(),
  );
  const y = Math.floor(total / 12);
  const m = total % 12;
  const u = units[lang];
  return [
    y ? `${y} ${u.y[y === 1 ? 0 : 1]}` : "",
    m ? `${m} ${u.m[m === 1 ? 0 : 1]}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function month(date: string, lang: Language) {
  return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", {
    month: "short",
    year: "numeric",
  })
    .format(new Date(date + "-02"))
    .replace(".", "")
    .replace(" de ", " ");
}

/** Renders "**bold**" segments as emphasised text so key wins stand out. */
/** `**bold**` and `[[label]]` (link to the publication) inside story text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|\[\[.+?\]\])/g).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**"))
          return (
            <strong key={i} className="font-medium text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        if (part.startsWith("[[") && part.endsWith("]]"))
          return <PaperRef key={i} label={part.slice(2, -2)} />;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function CompanyCard({
  item,
  present,
  lang,
}: {
  item: ExperienceCompany;
  present: string;
  lang: Language;
}) {
  const first = item.roles[item.roles.length - 1];
  const latest = item.roles[0];
  const isCurrent = latest.endDate === null;
  const range = `${month(first.startDate, lang)} - ${
    latest.endDate ? month(latest.endDate, lang) : present
  }`;

  return (
    <Reveal className="glass rounded-[28px] p-6 md:p-9">
      {/* Company header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <div className="glass-inner flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[15px] font-semibold text-ink">
            {item.logo}
          </div>
          <div>
            <h3 className="text-2xl tracking-[-0.025em] text-ink md:text-[28px]">
              {item.company}
            </h3>
            <p className="mt-0.5 text-sm text-ink-3">
              {item.descriptor} · {item.location}
            </p>
          </div>
        </div>

        <div className="md:text-right">
          <p className="text-[15px] text-ink">{range}</p>
          <p className="text-[13px] text-ink-3">
            {duration(first.startDate, latest.endDate, lang)}
          </p>
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ink-2 md:text-base">
        {item.summary}
      </p>
      {item.badge && (
        <span
          className="mt-4 inline-flex items-center rounded-full border px-3 py-0.5 text-xs"
          style={{
            color: ICE,
            borderColor: `${ICE}40`,
            background: `${ICE}12`,
          }}
        >
          {item.badge}
        </span>
      )}

      {/* Roles timeline */}
      <ol className="relative mt-8 space-y-9">
        <span className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-[#a9d2ec]/50 via-white/10 to-transparent" />
        {item.roles.map((role, i) => {
          const active = isCurrent && i === 0;
          return (
            <li key={role.role + role.startDate} className="relative pl-8">
              <span
                className={cn(
                  "absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2",
                  active ? "" : "border-line-strong bg-canvas",
                )}
                style={
                  active
                    ? {
                        borderColor: ICE,
                        background: ICE,
                        boxShadow: `0 0 14px ${ICE}`,
                      }
                    : undefined
                }
              />
              <h4 className="text-lg tracking-[-0.02em] text-ink md:text-xl">
                {role.role}
              </h4>
              <p className="mt-0.5 text-[13px] text-ink-3">
                {month(role.startDate, lang)} -{" "}
                {role.endDate ? month(role.endDate, lang) : present} ·{" "}
                {duration(role.startDate, role.endDate, lang)} · {role.mode}
              </p>
              {/* Lead paragraph */}
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink">
                <Rich text={role.story[0]} />
              </p>

              {/* Headline deliveries */}
              {role.featured && (
                <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {role.featured.map((f) => (
                    <div key={f.title} className="glass-inner rounded-2xl p-5">
                      <p
                        className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em]"
                        style={{ color: ICE }}
                      >
                        {f.title}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-2">
                        <Rich text={f.text} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* The rest of the story */}
              {role.story.length > 1 && (
                <div className="mt-5 max-w-3xl space-y-3 text-[15px] leading-relaxed text-ink-2">
                  {role.story.slice(1).map((paragraph) => (
                    <p key={paragraph}>
                      <Rich text={paragraph} />
                    </p>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Stack used there */}
      <div className="mt-8 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-6">
        {item.technologies.map((tech) => (
          <span
            key={tech}
            className="glass-inner rounded-full px-2.5 py-0.5 text-xs text-ink-2"
          >
            {tech}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

export function Experience() {
  const { t, language } = useLanguage();

  return (
    <Section id="experience">
      <Container>
        <SectionHeader
          eyebrow={t.nav.experience}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
        />

        <div className="space-y-4">
          {t.experience.companies.map((item) => (
            <CompanyCard
              key={item.company}
              item={item}
              present={t.experience.present}
              lang={language}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
