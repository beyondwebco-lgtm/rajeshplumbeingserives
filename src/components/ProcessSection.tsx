"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DynamicIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-[#F2F8FC] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
            Simple Process
            <span
              className="h-1.5 w-6 rounded-full bg-[#00B5DF]"
              aria-hidden="true"
            />
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-heading text-2xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#4A6075] sm:mt-4 sm:text-base">
            A clear four-step flow from your first enquiry to checking the
            completed plumbing work.
          </p>
        </Reveal>

        <div className="relative mt-12 sm:mt-16">
          {/* Connecting animated horizontal timeline line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-9 hidden h-0.5 bg-[#D4E4F0] lg:block"
          >
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#007CC3] via-[#00B5DF] to-[#082B50]"
            />
          </div>

          {/* Connecting animated vertical timeline line on mobile */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[1.65rem] top-8 w-0.5 bg-[#D4E4F0] sm:hidden"
          >
            <motion.div
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ originY: 0 }}
              className="h-full w-full bg-gradient-to-b from-[#007CC3] via-[#00B5DF] to-[#082B50]"
            />
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {siteConfig.processSteps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.08}
                className="relative"
              >
                <li className="group relative flex h-full items-start gap-4 sm:flex-col sm:items-center sm:rounded-2xl sm:border sm:border-[#D4E4F0] sm:bg-white sm:p-7 sm:text-center sm:shadow-sm sm:shadow-[#082B50]/5 sm:transition-all sm:duration-300 sm:hover:-translate-y-1 sm:hover:shadow-lg lg:gap-0 lg:rounded-none lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:translate-y-0 lg:hover:shadow-none">
                  {/* Step icon badge */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-4 border-[#F2F8FC] bg-[#082B50] text-white shadow-lg shadow-[#082B50]/15 transition-transform duration-300 group-hover:scale-105 sm:h-18 sm:w-18">
                    <DynamicIcon
                      name={step.icon}
                      className="h-5 w-5 text-[#7ADAF0] sm:h-7 sm:w-7"
                      aria-hidden="true"
                    />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#007CC3] font-heading text-[11px] font-extrabold text-white ring-2 ring-white sm:h-7 sm:w-7 sm:text-xs">
                      {index + 1}
                    </span>
                  </div>

                  <div className="flex-1 rounded-2xl border border-[#D4E4F0] bg-white p-5 shadow-sm shadow-[#082B50]/5 sm:mt-5 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none lg:mt-6 lg:w-full lg:rounded-2xl lg:border lg:border-[#D4E4F0] lg:bg-white lg:p-6 lg:shadow-sm lg:shadow-[#082B50]/5 lg:transition-all lg:duration-300 lg:group-hover:-translate-y-1 lg:group-hover:border-[#00B5DF]/60 lg:group-hover:shadow-lg">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007CC3]">
                      Step {index + 1}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#082B50] sm:mt-1.5 sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A6075] sm:mt-2.5">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
