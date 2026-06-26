"use client";

import { Chip } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedChars,
  AnimatedGradientTitle,
  AnimatedWords,
  TypewriterText,
} from "@/components/motion/AnimatedText";
import { useLocale } from "@/contexts/LocaleContext";
import {
  fadeUp,
  staggerContainer,
  staggerFast,
} from "@/lib/animations";

export function HeroSection() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();
  const steps = t.hero.steps;

  if (reduceMotion) {
    return (
      <section className="mb-10">
        <Chip color="accent" variant="soft" size="sm" className="mb-4">
          {t.hero.badge}
        </Chip>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {t.hero.title}
        </h1>
        <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">
          {t.hero.description}
        </p>
        <ul className="mt-5 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
          {steps.map((step) => (
            <li key={step} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {step}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <motion.section
      className="mb-10"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp}>
        <Chip color="accent" variant="soft" size="sm" className="mb-4">
          <AnimatedChars text={t.hero.badge} delay={0.05} />
        </Chip>
      </motion.div>

      <AnimatedGradientTitle
        text={t.hero.title}
        className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
      />

      <TypewriterText
        as="p"
        text={t.hero.description}
        className="mt-3 max-w-lg text-lg leading-relaxed text-muted"
      />

      <motion.ul
        variants={staggerFast}
        className="mt-5 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2"
      >
        {steps.map((step, index) => (
          <motion.li
            key={step}
            variants={fadeUp}
            className="flex items-center gap-2"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              animate={{ scale: [1, 1.2, 1], opacity: [0.75, 1, 0.75] }}
              transition={{
                delay: 0.5 + index * 0.15,
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <AnimatedWords text={step} delay={0.42 + index * 0.08} />
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}
