import { DynamicIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function ProblemsSection() {
  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Common Issues
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="problems-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Common Plumbing Problems We Help Address
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
            Addressing minor leaks and blockages early helps protect walls,
            floors and everyday fixtures from bigger inconvenience.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.commonProblems.map((problem, index) => (
            <Reveal
              key={problem.id}
              delay={Math.min((index % 4) * 0.05, 0.15)}
            >
              <div className="group flex h-full flex-col rounded-2xl border border-[#D4E4F0] bg-[#F2F8FC]/60 p-6 transition-all duration-300 hover:border-[#00B5DF]/70 hover:bg-white hover:shadow-lg hover:shadow-[#082B50]/6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0] transition-colors duration-300 group-hover:bg-[#007CC3] group-hover:text-white group-hover:ring-[#007CC3]">
                  <DynamicIcon
                    name={problem.icon}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-[#082B50]">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A6075]">
                  {problem.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
