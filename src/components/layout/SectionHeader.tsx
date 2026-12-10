import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", className)}>
      {/* Skip the eyebrow when it just repeats the title ("Projects" / "Projects.") */}
      {typeof title !== "string" || title.replace(/\.$/, "") !== eyebrow ? (
        <p className="mb-3 text-sm font-semibold text-ink-3 md:text-base">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-5xl text-ink md:text-7xl">{title}</h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-xl leading-snug text-ink-2 md:text-2xl">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
