"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = siteConfig.galleryItems;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F2F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Work Gallery
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Plumbing Service Showcase
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
            Representative photographs illustrating common plumbing repairs,
            installations, drainage work and water system setups.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min((idx % 4) * 0.05, 0.15)}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#D4E4F0] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00B5DF] hover:shadow-xl hover:shadow-[#082B50]/10"
                aria-label={`View larger image: ${item.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F2F9]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#082B50]/75 via-[#082B50]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#082B50] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="inline-block rounded-md bg-[#00B5DF]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#051D37]">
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

        <p className="mt-6 text-center text-xs text-[#4A6075]">
          Note: Gallery photos are illustrative images representing service
          categories and will be replaced with actual job photographs once
          provided by the business.
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#051D37]/92 p-4 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image viewer"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + items.length) % items.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#082B50] shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full bg-[#051D37]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-1 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-[#7ADAF0]">{activeItem.note}</p>
                </div>
                <span className="text-xs font-medium text-slate-300">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
