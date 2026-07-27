"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Scroll distance the effect spans, as a multiple of viewport height. */
const SPAN_MULTIPLIER = 2.4;
/** Fraction of the span spent easing in and out; the middle is held fully contracted. */
const RAMP = 0.3;
/** How far the frame shrinks while held. */
const MAX_SHRINK = 0.13;
/** Per-frame approach rate of the damped follower. Lower is smoother and lazier. */
const SMOOTHING = 0.075;

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** 0 → 1 → 0 across the span, with a plateau in the middle instead of a single peak. */
const curve = (progress: number) => {
  if (progress <= RAMP) return smoothstep(progress / RAMP);
  if (progress >= 1 - RAMP) return smoothstep((1 - progress) / RAMP);
  return 1;
};

interface HeroShowcaseProps {
  src: string;
  alt: string;
}

/**
 * The dashboard starts edge-to-edge, eases into a bordered card, holds there, then opens back out
 * to full width. Scroll position feeds a damped follower rather than driving the frame directly —
 * wheel and trackpad deltas arrive in coarse jumps, and mapping them 1:1 looks snappy and cheap.
 *
 * Styles are written straight to the DOM instead of through state, so a glide costs no re-renders.
 */
const HeroShowcase = ({ src, alt }: HeroShowcaseProps) => {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frame = frameRef.current;
    if (!frame) return;

    let target = 0;
    let current = 0;
    let raf = 0;
    let settled = false;

    const paint = (value: number) => {
      frame.style.transform = `scale(${1 - value * MAX_SHRINK})`;
      frame.style.borderRadius = `${value * 14}px`;
      frame.style.borderColor = `rgba(226, 232, 240, ${value})`;
    };

    const measure = () => {
      const span = window.innerHeight * SPAN_MULTIPLIER;
      return curve(Math.min(1, Math.max(0, window.scrollY / span)));
    };

    const tick = () => {
      const difference = target - current;
      if (Math.abs(difference) < 0.0004) {
        current = target;
        paint(current);
        raf = 0;
        return;
      }
      current += difference * SMOOTHING;
      paint(current);
      raf = requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      target = measure();
      if (!settled) {
        // Landing mid-page (a refresh or an anchor) should not glide in from zero.
        settled = true;
        current = target;
        paint(current);
        return;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="overflow-hidden">
      <div
        ref={frameRef}
        className="relative mx-auto w-full origin-top overflow-hidden border bg-white"
        style={{
          transform: "scale(1)",
          borderRadius: "0px",
          borderColor: "rgba(226, 232, 240, 0)",
          willChange: "transform",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={2880}
          height={1422}
          className="h-auto w-full"
          sizes="100vw"
          priority
        />
      </div>
    </div>
  );
};

export { HeroShowcase };
