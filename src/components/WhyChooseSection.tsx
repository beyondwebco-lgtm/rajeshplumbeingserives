import { DynamicIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#082B50] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle geometric water grid */}
      <div
        aria-hidden="true"
        className="water-grid-subtle pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#00B5DF]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#007CC3]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7ADAF0]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Our Values
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="why-choose-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl"
          >
            Why Choose {siteConfig.businessName}?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Straightforward local service built around clear communication,
            practical repairs and respect for your home or workspace.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyChooseUs.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min((index % 3) * 0.06, 0.18)}
            >
              <div className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#00B5DF]/50 hover:bg-white/[0.1]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00B5DF]/20 text-[#7ADAF0] ring-1 ring-[#00B5DF]/30 transition-colors duration-300 group-hover:bg-[#00B5DF] group-hover:text-[#051D37]">
                  <DynamicIcon
                    name={item.icon}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
