"use client";

import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "framer-motion";
import Particles, { useParticlesProvider } from "@tsparticles/react";
import { useEffect, useMemo, useState } from "react";
import { getParticleOptions } from "@/lib/particle-config";

function ParticleLayer() {
  const { loaded } = useParticlesProvider();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const options = useMemo(() => getParticleOptions(isDark), [isDark]);

  if (!loaded || !mounted) return null;

  return (
    <Particles
      id="qr-particles"
      className="absolute inset-0 h-full w-full"
      options={options}
    />
  );
}

function AnimatedOrb({
  className,
  animate,
  duration,
}: {
  className: string;
  animate: { x: number[]; y: number[]; scale: number[] };
  duration: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className} />;
  }

  return (
    <motion.div
      className={className}
      animate={animate}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        repeatType: "mirror",
      }}
    />
  );
}

export function PageBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className="page-background">
      <div className="page-background__base" />
      <div className="page-background__mesh" />

      <AnimatedOrb
        className="page-background__orb page-background__orb--1"
        duration={22}
        animate={{
          x: [0, 48, -24, 0],
          y: [0, 56, 28, 0],
          scale: [1, 1.08, 1.04, 1],
        }}
      />
      <AnimatedOrb
        className="page-background__orb page-background__orb--2"
        duration={28}
        animate={{
          x: [0, -60, 32, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.06, 1.02, 1],
        }}
      />
      <AnimatedOrb
        className="page-background__orb page-background__orb--3"
        duration={26}
        animate={{
          x: [0, 36, -40, 0],
          y: [0, -48, 24, 0],
          scale: [1, 1.05, 1.03, 1],
        }}
      />

      <div className="page-background__particles">
        {!reduceMotion && <ParticleLayer />}
      </div>

      <div className="page-background__grid" />
      <div className="page-background__dots" />
      <div className="page-background__noise" />
      <div className="page-background__vignette" />
    </div>
  );
}
