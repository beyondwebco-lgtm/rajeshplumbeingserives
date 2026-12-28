"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<number>(1);
  const touchStartX = useRef<number | null>(null);
  const items = siteConfig.galleryItems;

  const goNext = () => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  };

  const goPrev = () => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F2F8FC] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
            Work Gallery
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-heading text-2xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Our Plumbing Work Gallery
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#4A6075] sm:mt-4 sm:text-base">
            Photos and video showcasing water filtration pipelines, kitchen sink
            fittings and under-sink drainage plumbing work.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <button
                type="button"
                onClick={() => {
                  setDirection(1);
                  setSelectedIndex(idx);
                }}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#D4E4F0] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00B5DF] hover:shadow-xl hover:shadow-[#082B50]/10 active:scale-[0.99]"
                aria-label={
                  item.type === "video"
                    ? `Play video: ${item.title}`
                    : `View larger image: ${item.title}`
                }
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#051D37]">
                  {item.type === "video" && item.video ? (
                    <>
                      <video
                        src={item.video}
                        preload="metadata"
                        muted
                        playsInline
                        aria-label={item.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <span className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#007CC3]/95 text-white shadow-lg ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </>
                  ) : item.image ? (
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : null}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#082B50]/82 via-[#082B50]/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {item.type === "image" && (
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#082B50] opacity-90 shadow-sm backdrop-blur-sm transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="inline-block rounded-md bg-[#00B5DF]/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#051D37]">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-heading text-sm font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Touch-Friendly Lightbox Modal (supports images & video) */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#051D37]/94 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 48) {
                if (delta < 0) goNext();
                else goPrev();
              }
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close media viewer"
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous item"
              className="absolute left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-5 sm:flex"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next item"
              className="absolute right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-5 sm:flex"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#082B50] shadow-2xl sm:rounded-3xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#051D37]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, x: direction * 28, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction * -28, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {activeItem.type === "video" && activeItem.video ? (
                      <video
                        src={activeItem.video}
                        controls
                        autoPlay
                        playsInline
                        aria-label={activeItem.imageAlt}
                        className="h-full w-full bg-black object-contain"
                      />
                    ) : activeItem.image ? (
                      <Image
                        src={activeItem.image}
                        alt={activeItem.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-contain"
                      />
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
                <div>
                  <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-[#7ADAF0]">{activeItem.note}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous item"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white sm:hidden"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.2rem] text-center text-xs font-medium text-slate-300">
                    {selectedIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next item"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white sm:hidden"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
