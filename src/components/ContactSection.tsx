import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  getTelHref,
  getWhatsAppUrl,
  hasValidEmail,
  hasValidPhone,
  hasValidTimings,
  hasValidWhatsApp,
  siteConfig,
} from "@/config/site";

export function ContactSection() {
  const phoneAvailable = hasValidPhone();
  const whatsappAvailable = hasValidWhatsApp();
  const emailAvailable = hasValidEmail();
  const timingsAvailable = hasValidTimings();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
            Contact Us
            <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl"
          >
            Find {siteConfig.businessName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
            Visit our location in Kalapuram Basti, Hyderabad or use the
            directions link to navigate directly on Google Maps.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Side — Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#D4E4F0] bg-[#F2F8FC] p-7 sm:p-9">
              <div>
                <h3 className="font-heading text-2xl font-extrabold text-[#082B50]">
                  {siteConfig.businessName}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#007CC3]">
                  {siteConfig.industry} &bull; Hyderabad
                </p>

                <dl className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-heading text-xs font-bold uppercase tracking-wider text-[#4A6075]">
                        Address
                      </dt>
                      <dd className="mt-1 font-medium leading-relaxed text-[#082B50]">
                        {siteConfig.address.full}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-heading text-xs font-bold uppercase tracking-wider text-[#4A6075]">
                        Phone Number
                      </dt>
                      <dd className="mt-1 font-medium text-[#082B50]">
                        {phoneAvailable ? (
                          <a
                            href={getTelHref()}
                            className="text-[#007CC3] hover:underline"
                          >
                            {siteConfig.contact.phoneDisplay}
                          </a>
                        ) : (
                          <span className="text-[#4A6075]">
                            {siteConfig.contact.placeholders.phone}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-heading text-xs font-bold uppercase tracking-wider text-[#4A6075]">
                        WhatsApp
                      </dt>
                      <dd className="mt-1 font-medium text-[#082B50]">
                        {whatsappAvailable ? (
                          <a
                            href={getWhatsAppUrl(
                              `Hello ${siteConfig.businessName}, I would like to enquire about plumbing services.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#007CC3] hover:underline"
                          >
                            {siteConfig.contact.whatsappDisplay ||
                              "Chat on WhatsApp"}
                          </a>
                        ) : (
                          <span className="text-[#4A6075]">
                            {siteConfig.contact.placeholders.whatsapp}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="font-heading text-xs font-bold uppercase tracking-wider text-[#4A6075]">
                        Email
                      </dt>
                      <dd className="mt-1 break-all font-medium text-[#082B50]">
                        {emailAvailable ? (
                          <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="text-[#007CC3] hover:underline"
                          >
                            {siteConfig.contact.email}
                          </a>
                        ) : (
                          <span className="text-[#4A6075]">
                            {siteConfig.contact.placeholders.email}
                          </span>
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm ring-1 ring-[#D4E4F0]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-heading text-xs font-bold uppercase tracking-wider text-[#4A6075]">
                        Business Hours
                      </dt>
                      <dd className="mt-1 font-medium text-[#4A6075]">
                        {timingsAvailable
                          ? siteConfig.contact.timings
                          : siteConfig.contact.placeholders.timings}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-[#D4E4F0] pt-6">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#082B50] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#007CC3]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Side — Google Maps Embed */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-3xl border border-[#D4E4F0] bg-[#E8F2F9] shadow-sm sm:min-h-[440px]">
              <iframe
                src={siteConfig.maps.embedUrl}
                title={`${siteConfig.businessName} location on Google Maps`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[380px] w-full border-0 sm:min-h-[440px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
