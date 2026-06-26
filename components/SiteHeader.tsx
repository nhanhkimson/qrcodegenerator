"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedChars } from "@/components/motion/AnimatedText";
import { LanguageToggle } from "@/components/LanguageToggle";
import { QrLogo } from "@/components/QrLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useLocale } from "@/contexts/LocaleContext";
import { slideDown } from "@/lib/animations";

export function SiteHeader() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      className="sticky top-0 z-20 border-b border-separator bg-surface/80 backdrop-blur-lg"
      initial={reduceMotion ? false : "hidden"}
      animate="show"
      variants={slideDown}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center gap-2.5"
          whileHover={reduceMotion ? undefined : { scale: 1.01 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <QrLogo className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold tracking-wide text-foreground">
            <AnimatedChars text={t.header.title} delay={0.08} />
          </span>
        </motion.div>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}
