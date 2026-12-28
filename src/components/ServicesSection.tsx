"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { DynamicIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function ServicesSection() {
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
      className="relative bg-[#F2F8FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Our Services
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Practical Plumbing Services for Every Need
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
            Explore our core plumbing repair, installation and maintenance
            services in Hyderabad. Service availability can be confirmed when
            you enquire.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <Reveal
              key={service.id}
              delay={Math.min((index % 3) * 0.06, 0.18)}
              className={
                index === siteConfig.services.length - 1 &&
                siteConfig.services.length % 3 === 1
                  ? "sm:col-span-2 lg:col-span-1 lg:col-start-2"
                  : ""
              }
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4E4F0] bg-white shadow-sm shadow-[#082B50]/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00B5DF]/60 hover:shadow-xl hover:shadow-[#082B50]/10">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F2F9]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#082B50]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {service.category}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-6 pt-7">
                  <span className="absolute -top-6 right-5 flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white bg-[#007CC3] text-white shadow-md shadow-[#007CC3]/25 transition-colors duration-300 group-hover:bg-[#082B50]">
                    <DynamicIcon
                      name={service.icon}
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="font-heading text-lg font-bold text-[#082B50]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A6075]">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-[#E8F2F9] pt-4">
                    <button
                      type="button"
                      onClick={() => handleEnquireClick(service.title)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F2F8FC] px-4 py-2.5 text-sm font-semibold text-[#007CC3] transition-all duration-200 hover:bg-[#007CC3] hover:text-white"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
