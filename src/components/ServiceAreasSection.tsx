import Link from "next/link";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

export function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="water-dot-pattern pointer-events-none absolute right-0 top-0 h-72 w-72 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
              <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
              Service Areas
            </p>
            <h2
              id="service-areas-heading"
              className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#082B50] sm:text-4xl"
            >
              Plumbing Services in Hyderabad
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
              Based in Kalapuram Basti, Hyderabad – 500049, {siteConfig.businessName}{" "}
              outlines proposed service coverage across nearby residential and
              commercial neighbourhoods.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A6075]">
              Please confirm exact visit availability for your location before
              scheduling a plumbing service.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-[#007CC3] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#007CC3]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#082B50]"
              >
                Check Service Availability in Your Area
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D4E4F0] bg-[#F2F8FC] px-5 py-3.5 text-sm font-semibold text-[#082B50] transition-colors hover:border-[#007CC3] hover:bg-white"
              >
                <Navigation className="h-4 w-4 text-[#007CC3]" aria-hidden="true" />
                View Base Location
              </a>
            </div>
          </Reveal>

          {/* Right Location Grid */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D4E4F0] bg-[#F2F8FC] p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#D4E4F0] pb-4">
                <h3 className="font-heading text-base font-bold text-[#082B50]">
                  Proposed Coverage Locations
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#007CC3] ring-1 ring-[#D4E4F0]">
                  Hyderabad, Telangana
                </span>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {siteConfig.serviceAreas.map((area) => (
                  <li
                    key={area.name}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all duration-200 hover:border-[#00B5DF] hover:bg-white hover:shadow-sm ${
                      area.primary
                        ? "border-[#007CC3]/35 bg-white text-[#082B50]"
                        : "border-[#D4E4F0] bg-white/80 text-[#0B2239]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        area.primary
                          ? "bg-[#007CC3] text-white"
                          : "bg-[#E0F5FB] text-[#007CC3]"
                      }`}
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{area.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
