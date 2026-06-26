"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";
import { easeOut } from "@/lib/animations";
import {
  segmentGraphemes,
  segmentForTypewriter,
  segmentWords,
  shouldAnimateTextByParts,
} from "@/lib/text/segments";

type AnimatedWordsProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
};

export function AnimatedWords({
  text,
  className,
  delay = 0,
  as = "span",
}: AnimatedWordsProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as];
  const animateByParts = shouldAnimateTextByParts(text, locale);

  if (reduceMotion || !animateByParts) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const words = segmentWords(text, locale);

  return (
    <MotionTag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "105%", filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: delay + index * 0.045,
              duration: 0.5,
              ease: easeOut,
            }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

type AnimatedCharsProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "p" | "div";
};

export function AnimatedChars({
  text,
  className,
  delay = 0,
  as = "span",
}: AnimatedCharsProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as];
  const animateByParts = shouldAnimateTextByParts(text, locale);

  if (reduceMotion || !animateByParts) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const chars = segmentGraphemes(text, locale);

  return (
    <MotionTag className={className} aria-label={text}>
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + index * 0.028,
            duration: 0.38,
            ease: easeOut,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </MotionTag>
  );
}

type AnimatedGradientTitleProps = {
  text: string;
  className?: string;
};

export function AnimatedGradientTitle({
  text,
  className,
}: AnimatedGradientTitleProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const animateByParts = shouldAnimateTextByParts(text, locale);

  if (reduceMotion || !animateByParts) {
    return <h1 className={className}>{text}</h1>;
  }

  const words = segmentWords(text, locale);

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: "115%", rotateX: 48 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: 0.1 + index * 0.09,
              duration: 0.65,
              ease: easeOut,
            }}
            style={{ transformPerspective: 800 }}
          >
            {word}
            {index < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

type AnimatedStatusTextProps = {
  text: string;
  className?: string;
};

export function AnimatedStatusText({ text, className }: AnimatedStatusTextProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const animateByParts = shouldAnimateTextByParts(text, locale);

  if (reduceMotion || !animateByParts) {
    return <span className={className}>{text}</span>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={text}
        className={`inline-block ${className ?? ""}`}
        initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
        transition={{ duration: 0.28, ease: easeOut }}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

type AnimatedNumberProps = {
  value: number;
  className?: string;
  suffix?: string;
};

export function AnimatedNumber({
  value,
  className,
  suffix = "",
}: AnimatedNumberProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span className={className}>
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span className={className}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className="inline-block tabular-nums"
          initial={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          transition={{ duration: 0.22, ease: easeOut }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
      {suffix}
    </span>
  );
}

type AnimatedRevealProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function AnimatedReveal({ text, className, delay = 0 }: AnimatedRevealProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const animateByParts = shouldAnimateTextByParts(text, locale);

  if (reduceMotion || !animateByParts) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
      animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
      transition={{ delay, duration: 0.55, ease: easeOut }}
    >
      {text}
    </motion.span>
  );
}

type TypewriterTextProps = {
  text: string;
  className?: string;
  as?: "p" | "span" | "div";
  speed?: number;
  deleteSpeed?: number;
  pauseEnd?: number;
  pauseStart?: number;
};

export function TypewriterText({
  text,
  className,
  as = "p",
  speed = 34,
  deleteSpeed = 18,
  pauseEnd = 2400,
  pauseStart = 500,
}: TypewriterTextProps) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();
  const Tag = as;
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  const units = useMemo(
    () => segmentForTypewriter(text, locale),
    [text, locale],
  );

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(text);
      return;
    }

    let index = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (!deleting) {
        index += 1;
        setDisplayed(units.slice(0, index).join(""));

        if (index >= units.length) {
          deleting = true;
          timer = setTimeout(step, pauseEnd);
          return;
        }

        timer = setTimeout(step, speed);
        return;
      }

      index -= 1;
      setDisplayed(units.slice(0, index).join(""));

      if (index <= 0) {
        deleting = false;
        timer = setTimeout(step, pauseStart);
        return;
      }

      timer = setTimeout(step, deleteSpeed);
    };

    setDisplayed("");
    timer = setTimeout(step, pauseStart);

    return () => clearTimeout(timer);
  }, [text, locale, units, reduceMotion, speed, deleteSpeed, pauseEnd, pauseStart]);

  useEffect(() => {
    if (reduceMotion) return;

    const blink = setInterval(() => {
      setShowCursor((current) => !current);
    }, 530);

    return () => clearInterval(blink);
  }, [reduceMotion]);

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      <span className="grid">
        <span
          aria-hidden
          className="col-start-1 row-start-1 invisible select-none"
        >
          {text}
        </span>
        <span className="col-start-1 row-start-1">
          {displayed}
          <span
            aria-hidden
            className={`ml-0.5 inline-block w-0.5 translate-y-px bg-accent align-middle transition-opacity duration-100 ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
            style={{ height: "1.05em" }}
          />
        </span>
      </span>
    </Tag>
  );
}
