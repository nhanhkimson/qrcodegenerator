"use client";

import { useEffect, useState } from "react";
import { Card, Separator } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedChars,
  AnimatedStatusText,
} from "@/components/motion/AnimatedText";
import { QrForm } from "@/components/qr/QrForm";
import { QrPreview } from "@/components/qr/QrPreview";
import { QrStylePanel } from "@/components/qr/QrStylePanel";
import {
  DEFAULT_QR_STYLE,
  loadStoredQrStyle,
  saveQrStyle,
  type QrStyle,
} from "@/components/qr/qr-style";
import { useLocale } from "@/contexts/LocaleContext";
import { fadeUp, staggerContainer } from "@/lib/animations";

type QrWorkspaceProps = {
  initialValue: string;
  qrSrc: string | null;
};

function PreviewHeader({ hasContent }: { hasContent: boolean }) {
  const { t } = useLocale();
  const status = hasContent ? t.workspace.ready : t.workspace.empty;

  return (
    <Card.Header className="flex flex-col items-start gap-1 px-6 pt-6">
      <Card.Title>
        <AnimatedChars text={t.workspace.preview} delay={0} />
      </Card.Title>
      <Card.Description>
        <AnimatedStatusText text={status} />
      </Card.Description>
    </Card.Header>
  );
}

export function QrWorkspace({ initialValue, qrSrc }: QrWorkspaceProps) {
  const [liveValue, setLiveValue] = useState(initialValue);
  const [qrStyle, setQrStyle] = useState<QrStyle>(DEFAULT_QR_STYLE);
  const reduceMotion = useReducedMotion();
  const hasContent = Boolean(liveValue.trim());

  useEffect(() => {
    setLiveValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    setQrStyle(loadStoredQrStyle());
  }, []);

  function handleStyleChange(next: QrStyle) {
    setQrStyle(next);
    saveQrStyle(next);
  }

  const formSection = (
    <>
      <QrForm initialValue={initialValue} onValueChange={setLiveValue} />
      <QrStylePanel style={qrStyle} onChange={handleStyleChange} />
    </>
  );

  const previewSection = (
    <Card className="surface-card overflow-hidden rounded-3xl">
      <PreviewHeader hasContent={hasContent} />
      <Separator className="my-4 opacity-60" />
      <Card.Content className="flex items-center justify-center px-6 pb-8 pt-2">
        <QrPreview text={liveValue} style={qrStyle} serverQrSrc={qrSrc} />
      </Card.Content>
    </Card>
  );

  if (reduceMotion) {
    return (
      <div className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <section className="surface-card order-2 flex-1 rounded-3xl p-6 lg:order-1 lg:p-8">
          {formSection}
        </section>
        <div className="order-1 w-full max-w-md lg:sticky lg:top-20 lg:order-2">
          {previewSection}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-start lg:gap-12"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.section
        variants={fadeUp}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="surface-card order-2 flex-1 rounded-3xl p-6 lg:order-1 lg:p-8"
      >
        {formSection}
      </motion.section>

      <motion.div
        variants={fadeUp}
        className="order-1 w-full max-w-md lg:sticky lg:top-20 lg:order-2"
      >
        {previewSection}
      </motion.div>
    </motion.div>
  );
}
