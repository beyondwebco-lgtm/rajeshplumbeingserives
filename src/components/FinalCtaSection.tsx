import Link from "next/link";
import { CalendarCheck, MessageCircle, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  getTelHref,
  getWhatsAppUrl,
  hasValidPhone,
  hasValidWhatsApp,
  siteConfig,
} from "@/config/site";

export function FinalCtaSection() {
  const phoneAvailable = hasValidPhone();
  const whatsappAvailable = hasValidWhatsApp();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#082B50] py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="water-grid-subtle pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#00B5DF]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#7ADAF0]">
            Local Plumbing Assistance in Hyderabad
          </p>
          <h2
            id="final-cta-heading"
            className="mt-5 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Need Help With a Plumbing Problem?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Contact {siteConfig.businessName} to discuss your plumbing
            requirements and arrange a suitable service visit.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            {phoneAvailable && (
              <a
                href={getTelHref()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#007CC3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#007CC3]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00B5DF] hover:text-[#051D37] sm:text-base"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
            )}

            {whatsappAvailable && (
              <a
                href={getWhatsAppUrl(
                  `Hello ${siteConfig.businessName}, I need help with a plumbing problem.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1FB858] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            )}

            {!phoneAvailable && !whatsappAvailable && (
              <Link
                href="/#enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#007CC3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#007CC3]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00B5DF] hover:text-[#051D37] sm:text-base"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book a Plumber
              </Link>
            )}

            <a
              href={siteConfig.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/60 hover:bg-white/20 sm:text-base"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
