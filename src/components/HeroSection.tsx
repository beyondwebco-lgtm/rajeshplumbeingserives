"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Home,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const highlightIcons = [Home, Building2, Wrench];
const SLIDE_INTERVAL_MS = 5800;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const slides = siteConfig.heroSlides;

  const goToNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);
  const goToPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length, activeIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goToNext();
      else goToPrev();
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[min(calc(100svh-4.5rem),760px)] items-center overflow-hidden bg-[#082B50] sm:min-h-[640px] lg:min-h-[700px] xl:min-h-[740px]"
    >
      {/* Background image slider with smooth crossfade + subtle Ken Burns zoom */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slides[activeIndex].id}
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.045 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: {
                duration: shouldReduceMotion ? 0 : 0.95,
                ease: [0.22, 1, 0.36, 1],
              },
              scale: { duration: 6.5, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={slides[activeIndex].image}
              alt={slides[activeIndex].imageAlt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="object-cover object-[70%_center] sm:object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Readability overlays tuned for mobile through ultrawide */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051D37]/94 via-[#082B50]/82 to-[#082B50]/45 sm:via-[#082B50]/75 sm:to-[#082B50]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051D37]/75 via-transparent to-[#051D37]/30"
        />
      </div>

      {/* Subtle glass slide controls on tablet/desktop */}
      <div className="pointer-events-none absolute inset-y-0 right-4 z-20 hidden items-center md:flex lg:right-8">
        <div className="pointer-events-auto flex flex-col gap-2">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#051D37]/45 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#00B5DF] hover:bg-[#007CC3]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#051D37]/45 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#00B5DF] hover:bg-[#007CC3]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle water wave decorative accent at bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-9 w-full sm:h-14 lg:h-16"
      >
        <path
          d="M0 36C240 72 480 0 720 36C960 72 1200 0 1440 36V72H0V36Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32">
        <div className="max-w-2xl">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#7ADAF0] backdrop-blur-sm sm:px-4 sm:text-xs"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
            {siteConfig.businessName} &bull; Hyderabad
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.08 }}
            className="mt-5 font-heading text-[2rem] font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]"
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.16 }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.24 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/#enquiry"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#007CC3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#007CC3]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00B5DF] hover:text-[#051D37] active:translate-y-0 sm:text-base"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Book a Plumber
            </Link>
            <Link
              href="/#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/20 active:scale-[0.99] sm:text-base"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Three supporting highlights */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.32 }}
            className="mt-8 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3.5"
          >
            {siteConfig.heroHighlights.map((highlight, idx) => {
              const Icon = highlightIcons[idx] ?? Wrench;
              return (
                <li
                  key={highlight}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#051D37]/55 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm sm:px-3.5 sm:text-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#00B5DF]/20 text-[#7ADAF0]">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {highlight}
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Slide indicators with animated progress fill & crossfading caption */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 sm:mt-10 sm:max-w-xl sm:pt-5">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Hero slide selection"
          >
            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                    active
                      ? "w-11 bg-white/30"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                >
                  {active && (
                    <motion.span
                      key={`${slide.id}-${isPaused}`}
                      initial={{ scaleX: shouldReduceMotion || isPaused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration:
                          shouldReduceMotion || isPaused
                            ? 0
                            : SLIDE_INTERVAL_MS / 1000,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "0% 50%" }}
                      className="absolute inset-0 rounded-full bg-[#00B5DF]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={slides[activeIndex].id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="text-xs font-medium text-slate-200"
            >
              {slides[activeIndex].caption}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
