"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  Description,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedChars,
  AnimatedNumber,
  AnimatedWords,
} from "@/components/motion/AnimatedText";
import { useLocale } from "@/contexts/LocaleContext";
import { fadeUp } from "@/lib/animations";

type QrFormProps = {
  initialValue: string;
  onValueChange?: (value: string) => void;
};

export function QrForm({ initialValue, onValueChange }: QrFormProps) {
  const { locale, t } = useLocale();
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [, startTransition] = useTransition();
  const reduceMotion = useReducedMotion();

  const presets = [
    { label: t.form.presets.url, value: "https://" },
    { label: t.form.presets.github, value: "https://github.com/nhanhkimson" },
    {
      label: t.form.presets.hello,
      value: locale === "km" ? "សួស្តី!" : "Hello, world!",
    },
  ] as const;

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    onValueChange?.(value);
  }, [value, onValueChange]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = value.trim();
      const nextUrl = next ? `/?q=${encodeURIComponent(next)}` : "/";
      const currentUrl =
        typeof window !== "undefined"
          ? window.location.pathname + window.location.search
          : "/";

      if (nextUrl !== currentUrl) {
        startTransition(() => router.replace(nextUrl, { scroll: false }));
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [value, router]);

  return (
    <motion.div
      className="flex flex-col gap-4"
      initial={reduceMotion ? false : "hidden"}
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
      }}
    >
      <motion.div variants={fadeUp}>
        <TextField fullWidth value={value} onChange={setValue}>
          <Label>
            <AnimatedChars text={t.form.content} delay={0} />
          </Label>
          <TextArea rows={4} placeholder={t.form.placeholder} />
          <Description>
            <AnimatedWords text={t.form.description} delay={0} />
          </Description>
        </TextField>
      </motion.div>

      <motion.div variants={fadeUp} className="text-sm text-muted">
        <AnimatedNumber value={value.length} suffix={t.form.characters} />
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <Button
            key={preset.label}
            size="sm"
            variant="secondary"
            onPress={() => setValue(preset.value)}
          >
            {preset.label}
          </Button>
        ))}
        <Button variant="ghost" size="sm" onPress={() => setValue("")}>
          {t.form.clear}
        </Button>
      </motion.div>
    </motion.div>
  );
}
