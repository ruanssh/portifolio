import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/layout/Reveal";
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
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-medium text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[15px] leading-relaxed text-ink-2 md:text-base"
        >
          <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-ink-3" />
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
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
  const range = `${month(first.startDate, lang)} – ${
    latest.endDate ? month(latest.endDate, lang) : present
  }`;

  return (
    <Reveal className="rounded-[28px] bg-surface p-7 md:p-12">
      {/* Company header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-lg font-semibold text-ink">
            {item.logo}
          </div>
          <div>
            <h3 className="text-3xl tracking-[-0.03em] text-ink md:text-4xl">
              {item.company}
            </h3>
            <p className="mt-1 text-ink-3">
              {item.descriptor} · {item.location}
            </p>
          </div>
        </div>

        <div className="md:text-right">
          <p className="text-[17px] text-ink">{range}</p>
          <p className="text-sm text-ink-3">
            {duration(first.startDate, latest.endDate, lang)}
          </p>
        </div>
      </div>

      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-2 md:text-xl">
        {item.summary}
      </p>
      {item.badge && (
        <span
          className="mt-5 inline-flex items-center rounded-full border px-3.5 py-1 text-sm"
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
      <ol className="relative mt-12 space-y-12">
        <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
        {item.roles.map((role, i) => {
          const active = isCurrent && i === 0;
          return (
            <li key={role.role + role.startDate} className="relative pl-10">
              <span
                className={cn(
                  "absolute left-0 top-[9px] h-[11px] w-[11px] rounded-full border-2",
                  active ? "" : "border-line-strong bg-surface",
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
              <h4 className="text-xl tracking-[-0.02em] text-ink md:text-2xl">
                {role.role}
              </h4>
              <p className="mt-1 text-sm text-ink-3">
                {month(role.startDate, lang)} –{" "}
                {role.endDate ? month(role.endDate, lang) : present} ·{" "}
                {duration(role.startDate, role.endDate, lang)} · {role.mode}
              </p>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-ink">
                {role.scope}
              </p>

              {role.groups && (
                <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {role.groups.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-2xl bg-surface-2/70 p-5 md:p-6"
                    >
                      <p
                        className="mb-3 text-xs font-semibold uppercase tracking-[0.08em]"
                        style={{ color: ICE }}
                      >
                        {group.title}
                      </p>
                      <Bullets items={group.items} />
                    </div>
                  ))}
                </div>
              )}

              {role.highlights && (
                <div className="mt-5">
                  <Bullets items={role.highlights} />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Stack used there */}
      <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-8">
        {item.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-surface-2 px-3 py-1 text-xs text-ink-2"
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
