"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DynamicIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function ServicesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(siteConfig.services.map((s) => s.category))
    );
    return ["All", ...unique];
  }, []);

  const filteredServices = useMemo(() => {
    if (selectedCategory === "All") return siteConfig.services;
    return siteConfig.services.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const handleEnquireClick = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("rps:select-service", { detail: serviceTitle })
    );
    const target = document.getElementById("enquiry");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-[#F2F8FC] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
            Our Services
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-heading text-2xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Practical Plumbing Services for Every Need
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#4A6075] sm:mt-4 sm:text-base">
            Explore our core plumbing repair, installation and maintenance
            services in Hyderabad. Service availability can be confirmed when
            you enquire.
          </p>
        </Reveal>

        {/* Smooth horizontal-scrolling category filter pills (all screen sizes) */}
        <div
          role="tablist"
          aria-label="Filter plumbing services by category"
          className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-10 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-[#D4E4F0] bg-white text-[#0B2239] hover:border-[#007CC3] hover:text-[#007CC3]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="serviceFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#082B50] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Smooth animated service cards grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }
                }
                transition={{
                  duration: 0.34,
                  delay: Math.min((index % 3) * 0.04, 0.12),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  selectedCategory === "All" &&
                  index === filteredServices.length - 1 &&
                  filteredServices.length % 3 === 1
                    ? "sm:col-span-2 lg:col-span-1 lg:col-start-2"
                    : ""
                }
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4E4F0] bg-white shadow-sm shadow-[#082B50]/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00B5DF]/70 hover:shadow-xl hover:shadow-[#082B50]/10">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F2F9]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-[#082B50]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {service.category}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col p-5 pt-7 sm:p-6 sm:pt-7">
                    <span className="absolute -top-6 right-5 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-[#007CC3] text-white shadow-md shadow-[#007CC3]/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#082B50]">
                      <DynamicIcon
                        name={service.icon}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </span>

                    <h3 className="font-heading text-lg font-bold text-[#082B50]">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A6075]">
                      {service.description}
                    </p>

                    <div className="mt-5 border-t border-[#E8F2F9] pt-4">
                      <button
                        type="button"
                        onClick={() => handleEnquireClick(service.title)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F2F8FC] px-4 py-2.5 text-sm font-semibold text-[#007CC3] transition-all duration-200 hover:bg-[#007CC3] hover:text-white active:scale-[0.99]"
                      >
                        Enquire Now
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
