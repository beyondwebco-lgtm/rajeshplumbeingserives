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
      className="bg-[#F2F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Simple Process
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
            A clear four-step flow from your first enquiry to checking the
            completed plumbing work.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Connecting animated horizontal timeline line on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-9 hidden h-0.5 bg-[#D4E4F0] lg:block"
          >
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-[#007CC3] via-[#00B5DF] to-[#082B50]"
            />
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {siteConfig.processSteps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.1}
                className="relative"
              >
                <li className="relative flex h-full flex-col items-center rounded-2xl border border-[#D4E4F0] bg-white p-7 text-center shadow-sm shadow-[#082B50]/5 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                  {/* Step circle */}
                  <div className="relative z-10 flex h-18 w-18 items-center justify-center rounded-2xl border-4 border-[#F2F8FC] bg-[#082B50] text-white shadow-lg shadow-[#082B50]/15">
                    <DynamicIcon
                      name={step.icon}
                      className="h-7 w-7 text-[#7ADAF0]"
                      aria-hidden="true"
                    />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#007CC3] font-heading text-xs font-extrabold text-white ring-2 ring-white">
                      {index + 1}
                    </span>
                  </div>

                  <div className="mt-6 lg:w-full lg:rounded-2xl lg:border lg:border-[#D4E4F0] lg:bg-white lg:p-6 lg:shadow-sm lg:shadow-[#082B50]/5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007CC3]">
                      Step {index + 1}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-[#082B50]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A6075]">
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
