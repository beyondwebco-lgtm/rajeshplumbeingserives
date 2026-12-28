"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Home,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const highlightIcons = [Home, Building2, Wrench];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const slides = siteConfig.heroSlides;

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  return (
    <section
      id="home"
      aria-label="Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex min-h-[600px] items-center overflow-hidden bg-[#082B50] sm:min-h-[640px] lg:min-h-[700px]"
    >
      {/* Background image slider with smooth crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slides[activeIndex].id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: shouldReduceMotion ? 0 : 0.9, ease: "easeInOut" },
              scale: { duration: 6, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={slides[activeIndex].image}
              alt={slides[activeIndex].imageAlt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Readability overlays tailored for left-aligned text */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#051D37]/92 via-[#082B50]/78 to-[#082B50]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051D37]/70 via-transparent to-[#051D37]/25"
        />
      </div>

      {/* Subtle water wave decorative accent at bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-14 lg:h-16"
      >
        <path
          d="M0 36C240 72 480 0 720 36C960 72 1200 0 1440 36V72H0V36Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-32">
        <div className="max-w-2xl">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#7ADAF0] backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            {siteConfig.businessName} &bull; Hyderabad
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-5 font-heading text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]"
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/#enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#007CC3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#007CC3]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00B5DF] hover:text-[#051D37] sm:text-base"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Book a Plumber
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/20 sm:text-base"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Three supporting highlights */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-10 flex flex-wrap gap-3 sm:gap-4"
          >
            {siteConfig.heroHighlights.map((highlight, idx) => {
              const Icon = highlightIcons[idx] ?? Wrench;
              return (
                <li
                  key={highlight}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#051D37]/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm sm:text-sm"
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

        {/* Slide switcher dots & active caption */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-5 sm:max-w-xl">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide selection">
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
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-8 bg-[#00B5DF]"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-xs font-medium text-slate-200">
            {slides[activeIndex].caption}
          </span>
        </div>
      </div>
    </section>
  );
}
