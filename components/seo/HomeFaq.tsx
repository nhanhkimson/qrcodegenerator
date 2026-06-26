"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { easeOut, fadeUp, staggerContainer } from "@/lib/animations";

const viewport = { once: true, amount: 0.2 };

const faqFadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export function HomeFaq() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <section
        aria-labelledby="faq-heading"
        className="mx-auto mt-16 max-w-3xl border-t border-separator pt-10"
      >
        <h2
          id="faq-heading"
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {t.faq.title}
        </h2>
        <p className="mt-2 text-sm text-muted">{t.faq.subtitle}</p>
        <dl className="mt-6 space-y-5">
          {t.faq.items.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-separator bg-surface-secondary px-4 py-4 sm:px-5"
            >
              <dt className="text-sm font-semibold text-foreground">
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto mt-16 max-w-3xl border-t border-separator pt-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <motion.h2
          id="faq-heading"
          variants={fadeUp}
          className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {t.faq.title}
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-2 text-sm text-muted">
          {t.faq.subtitle}
        </motion.p>

        <motion.dl
          variants={staggerContainer}
          className="mt-6 space-y-5"
        >
          {t.faq.items.map((item) => (
            <motion.div
              key={item.question}
              variants={faqFadeUp}
              whileHover={{
                y: -4,
                transition: { duration: 0.2, ease: easeOut },
              }}
              className="rounded-2xl border border-separator bg-surface-secondary px-4 py-4 transition-shadow duration-300 hover:border-accent/30 hover:shadow-[var(--surface-shadow)] sm:px-5"
            >
              <dt className="text-sm font-semibold text-foreground">
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {item.answer}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
