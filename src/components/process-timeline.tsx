"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type ProcessStep = {
  icon: LucideIcon;
  tag?: string;
  title: string;
  description: string;
};

// useLayoutEffect on the client, useEffect on the server (avoids SSR warning).
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const iconEls = useRef<(HTMLDivElement | null)[]>([]);

  // Measured rail geometry: pinned exactly between the first & last icon centers.
  const [rail, setRail] = useState<{ top: number; height: number }>({
    top: 0,
    height: 0,
  });
  // Each node's center as a fraction (0–1) of the rail, for perfect comet sync.
  const [fractions, setFractions] = useState<number[]>([]);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const container = ref.current;
      const els = iconEls.current;
      if (!container || els.length === 0 || !els[0] || !els[els.length - 1]) {
        return;
      }
      const cTop = container.getBoundingClientRect().top;
      const centers = els.map((el) => {
        const r = el!.getBoundingClientRect();
        return r.top - cTop + r.height / 2;
      });
      const first = centers[0];
      const last = centers[centers.length - 1];
      const span = last - first || 1;
      setRail({ top: first, height: last - first });
      setFractions(centers.map((c) => (c - first) / span));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [steps.length]);

  // Drive everything off a single scroll progress for the whole track.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.72", "end 0.62"],
  });

  // Smooth the raw scroll so the line + comet glide instead of jitter.
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.4,
  });

  // The comet head rides the very tip of the drawn line.
  const headTop = useTransform(progress, [0, 1], ["0%", "100%"]);
  const headOpacity = useTransform(progress, [0, 0.03, 0.97, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="relative z-10 max-w-3xl mx-auto pl-2">
      {/* Rail wrapper — pinned between the first and last node centers */}
      <div
        className="absolute left-[27px] md:left-[31px] w-[2px] pointer-events-none"
        style={{ top: rail.top, height: rail.height }}
      >
        {/* Faint static rail */}
        <div className="absolute inset-0 rounded-full bg-ink-muted/20" />

        {/* The line that draws itself as you scroll */}
        <motion.div
          style={{ scaleY: progress }}
          className="absolute inset-0 origin-top rounded-full bg-brand-mass"
        />

        {/* Comet head at the tip of the line */}
        <motion.div
          style={{ top: headTop, opacity: headOpacity }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.span
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0.15, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-mass/25"
          />
          <span className="relative block w-2.5 h-2.5 rounded-full bg-brand-deep" />
        </motion.div>
      </div>

      <div className="flex flex-col gap-12">
        {steps.map((step, idx) => (
          <TimelineNode
            key={idx}
            step={step}
            index={idx}
            progress={progress}
            threshold={
              fractions[idx] ??
              (steps.length > 1 ? idx / (steps.length - 1) : 0)
            }
            registerIcon={(el) => {
              iconEls.current[idx] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineNode({
  step,
  index,
  progress,
  threshold,
  registerIcon,
}: {
  step: ProcessStep;
  index: number;
  progress: MotionValue<number>;
  threshold: number;
  registerIcon: (el: HTMLDivElement | null) => void;
}) {
  // Activate just as the comet reaches the node.
  const raw = useTransform(
    progress,
    [Math.max(0, threshold - 0.06), Math.min(1, threshold + 0.015)],
    [0, 1]
  );
  const active = useSpring(raw, { stiffness: 200, damping: 18 });

  // The icon tile fills flat with brand-mass and lifts on activation.
  const fillOpacity = active;
  const tileScale = useTransform(active, [0, 1], [1, 1.07]);
  const tileLift = useTransform(active, [0, 1], [0, -2]);

  const Icon = step.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-start gap-6"
    >
      {/* Node tile */}
      <motion.div
        style={{ scale: tileScale, y: tileLift }}
        className="relative shrink-0"
      >
        <div
          ref={registerIcon}
          className="relative w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden surface-card"
        >
          {/* Resting icon, then a flat fill + white icon that cross-fade in. */}
          <span className="absolute inset-0 flex items-center justify-center text-brand-mass">
            <Icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.6} />
          </span>
          <motion.span
            style={{ opacity: fillOpacity }}
            className="absolute inset-0 bg-brand-mass"
          />
          <motion.span
            style={{ opacity: active }}
            className="absolute inset-0 flex items-center justify-center text-surface-raised"
          >
            <Icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.6} />
          </motion.span>
        </div>
      </motion.div>

      {/* Content */}
      <div className="pt-1.5 md:pt-2.5">
        <div className="flex items-center gap-3 mb-1.5">
          <span className="text-xs font-semibold tracking-widest uppercase text-ink-muted">
            Step {String(index + 1).padStart(2, "0")}
          </span>
          {step.tag && (
            <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-brand-mass/10 text-brand-mass">
              {step.tag}
            </span>
          )}
        </div>
        <h3 className="text-xl md:text-2xl font-serif font-medium tracking-tight mb-2 text-ink">
          {step.title}
        </h3>
        <p className="text-ink-muted font-sans leading-relaxed max-w-xl">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}
