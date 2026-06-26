"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedReveal,
  AnimatedWords,
} from "@/components/motion/AnimatedText";
import { useLocale } from "@/contexts/LocaleContext";
import { fadeIn } from "@/lib/animations";

export function SiteFooter() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <motion.footer
      className="relative z-10 mt-auto border-t border-separator bg-surface/70 px-4 py-6 text-center backdrop-blur-lg sm:px-6 lg:px-8"
      initial={reduceMotion ? false : "hidden"}
      animate="show"
      variants={fadeIn}
      transition={{ delay: 0.5 }}
    >
      <p className="text-sm text-muted">
        <AnimatedWords text={t.footer.madeBy} delay={0.55} />
        {" "}
        <motion.a
          href={t.footer.authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.45 }}
          whileHover={reduceMotion ? undefined : { y: -1 }}
        >
          <AnimatedReveal text={t.footer.authorName} delay={0.78} />
        </motion.a>
      </p>
    </motion.footer>
  );
}
