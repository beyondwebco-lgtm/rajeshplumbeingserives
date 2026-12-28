import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/config/site";

const focusPoints = [
  "Homes, apartments, offices & commercial properties",
  "Careful inspection before recommending repairs",
  "Suitable repairs and dependable plumbing installations",
  "Located in Kalapuram Basti, Hyderabad – 500049",
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <Reveal className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="water-dot-pattern absolute -bottom-6 -left-6 h-40 w-40 rounded-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#00B5DF]/12 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-3xl border border-[#D4E4F0] bg-[#F2F8FC] shadow-xl shadow-[#082B50]/8">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about-technician.webp"
                  alt="Plumbing technician inspecting a chrome faucet and brass pipe fitting with professional tools"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* Subtle grounded location badge */}
              <div className="flex items-center gap-3 border-t border-[#D4E4F0] bg-white px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F8FC] text-[#007CC3]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-[#082B50]">
                    Kalapuram Basti, Hyderabad
                  </p>
                  <p className="text-xs text-[#4A6075]">
                    Practical local plumbing assistance across nearby areas
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content Column */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
              <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
              About Us
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#082B50] sm:text-4xl"
            >
              Your Local Plumbing Service in Hyderabad
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4A6075] sm:text-lg">
              {siteConfig.businessName} focuses on providing practical plumbing
              solutions for homes, apartments, offices and commercial
              properties. Our aim is to help customers address everyday plumbing
              problems through careful inspection, suitable repairs and
              dependable installation services.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
              Whether it is a leaking tap, damaged pipeline, blocked drain or a
              new plumbing installation, we aim to make the process simple and
              convenient.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {focusPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F2F8FC] p-3.5 text-sm font-medium text-[#0B2239]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#007CC3]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-[#082B50] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#007CC3]"
              >
                Request a Service Visit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/#services"
                className="text-sm font-semibold text-[#007CC3] underline-offset-4 transition-colors hover:text-[#082B50] hover:underline"
              >
                Browse plumbing services
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
