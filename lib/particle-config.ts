import type { ISourceOptions } from "@tsparticles/engine";

export function getParticleOptions(isDark: boolean): ISourceOptions {
  const color = isDark ? "#b794f6" : "#7c3aed";
  const linkColor = isDark ? "#a78bfa" : "#8b5cf6";

  return {
    fullScreen: { enable: false, zIndex: 0 },
    fpsLimit: 60,
    detectRetina: true,
    smooth: true,
    particles: {
      number: {
        value: 56,
        density: { enable: true, width: 1200, height: 800 },
      },
      color: { value: color },
      shape: { type: "circle" },
      opacity: {
        value: { min: 0.1, max: isDark ? 0.4 : 0.32 },
        animation: {
          enable: true,
          speed: 0.5,
          sync: false,
        },
      },
      size: {
        value: { min: 1, max: 2.4 },
        animation: {
          enable: true,
          speed: 1.2,
          minimumValue: 0.8,
          sync: false,
        },
      },
      links: {
        enable: true,
        distance: 130,
        color: linkColor,
        opacity: isDark ? 0.16 : 0.12,
        width: 1,
      },
      move: {
        enable: true,
        speed: { min: 0.3, max: 0.9 },
        direction: "none",
        random: true,
        straight: false,
        outModes: { default: "bounce" },
      },
    },
    interactivity: {
      detectsOn: "window",
      events: {
        onHover: {
          enable: true,
          mode: "grab",
        },
        resize: { enable: true },
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: isDark ? 0.32 : 0.24,
          },
        },
      },
    },
  };
}
