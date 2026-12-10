import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appleEase } from "@/lib/motion";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  name: string;
  avatarImage: string;
  yearsExperience: number;
  email: string;
}

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay, ease: appleEase },
});

// Dissolves the grey studio backdrop into the page's black, keeping the face.
// Temporary switch while comparing the hero with and without the portrait.
const SHOW_PHOTO = false;

const portraitMask =
  "radial-gradient(ellipse 60% 64% at 50% 44%, #000 42%, transparent 80%)";

export function Hero({ name, avatarImage, yearsExperience, email }: HeroProps) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  // Bumping the key remounts the name, replaying the ice sweep on hover.
  const [cycle, setCycle] = useState(0);

  // As the hero scrolls away the portrait recedes and the type drifts up.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <div ref={ref} className="relative flex flex-col items-center text-center">
      {/* Portrait — the stage */}
      {SHOW_PHOTO && (
      <motion.div
        style={{ scale: photoScale, opacity: photoOpacity }}
        className="relative w-full max-w-[min(560px,90vw)]"
      >
        <motion.img
          src={avatarImage}
          alt={name}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: appleEase }}
          style={{ maskImage: portraitMask, WebkitMaskImage: portraitMask }}
          className="aspect-[1199/1312] w-full object-cover object-top brightness-[0.85] contrast-[1.15] grayscale"
        />
      </motion.div>
      )}

      {/* Name sits over the base of the portrait */}
      <motion.div
        style={{ y: textY }}
        className={`relative z-10 flex flex-col items-center ${
          SHOW_PHOTO
            ? "-mt-[calc(min(560px,90vw)*0.36)]"
            : "min-h-[calc(100svh-8rem)] justify-center"
        }`}
      >
        <motion.p
          {...enter(0.5)}
          className="mb-2 text-lg font-semibold text-ink-2 md:text-xl"
        >
          {t.hero.role}
        </motion.p>

        <motion.h1
          {...enter(0.6)}
          className="text-[clamp(3.5rem,11vw,8.5rem)] leading-[1.02] tracking-[-0.045em] text-ink"
        >
          <span
            key={cycle}
            onMouseEnter={() => setCycle((c) => c + 1)}
            style={{ animationDelay: cycle === 0 ? "1.1s" : "0s" }}
            className="text-ice animate-ice inline-block pb-[0.06em]"
          >
            {name}.
          </span>
        </motion.h1>

        <motion.p
          {...enter(0.75)}
          className="text-fade mt-6 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.02em] md:text-4xl"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          {...enter(0.9)}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <Button asChild size="lg">
            <a href="#projects">{t.hero.viewProjects}</a>
          </Button>
          <a
            href={`mailto:${email}`}
            className="group flex items-center text-[17px] text-ink transition-colors hover:text-ink-2"
          >
            {t.hero.getInTouch}
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.p {...enter(1)} className="mt-9 text-base text-ink-2 md:text-lg">
          {t.hero.current} · {t.hero.location} · {yearsExperience}+{" "}
          {t.hero.yearsExperience}
        </motion.p>
      </motion.div>
    </div>
  );
}
