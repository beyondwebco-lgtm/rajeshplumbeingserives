import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  getTelHref,
  getWhatsAppUrl,
  hasValidEmail,
  hasValidPhone,
  hasValidTimings,
  hasValidWhatsApp,
  siteConfig,
} from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const phoneAvailable = hasValidPhone();
  const whatsappAvailable = hasValidWhatsApp();
  const emailAvailable = hasValidEmail();
  const timingsAvailable = hasValidTimings();

  return (
    <footer className="bg-[#051D37] pb-[calc(6rem+env(safe-area-inset-bottom))] text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              Practical residential and commercial plumbing solutions in
              Hyderabad—focused on careful inspection, suitable repairs and
              dependable installations.
            </p>
            <a
              href={siteConfig.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#7ADAF0] transition-colors hover:border-[#00B5DF]/60 hover:bg-white/10"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Google Maps Directions
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#7ADAF0]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#enquiry"
                  className="transition-colors hover:text-white"
                >
                  Book a Plumber
                </Link>
              </li>
              <li>
                <Link
                  href="/#faqs"
                  className="transition-colors hover:text-white"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Plumbing Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#7ADAF0]">
              Plumbing Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {siteConfig.services.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#services"
                  className="font-medium text-[#7ADAF0] transition-colors hover:text-white"
                >
                  View All Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#7ADAF0]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00B5DF]"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#00B5DF]"
                  aria-hidden="true"
                />
                {phoneAvailable ? (
                  <a
                    href={getTelHref()}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    Phone: {siteConfig.contact.placeholders.phone}
                  </span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#00B5DF]"
                  aria-hidden="true"
                />
                {whatsappAvailable ? (
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${siteConfig.businessName}, I would like to enquire about plumbing services.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.whatsappDisplay || "WhatsApp Chat"}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    WhatsApp: {siteConfig.contact.placeholders.whatsapp}
                  </span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#00B5DF]"
                  aria-hidden="true"
                />
                {emailAvailable ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    Email: {siteConfig.contact.placeholders.email}
                  </span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#00B5DF]"
                  aria-hidden="true"
                />
                <span>
                  {timingsAvailable
                    ? siteConfig.contact.timings
                    : `Timings: ${siteConfig.contact.placeholders.timings}`}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              Copyright &copy; {year} {siteConfig.businessName}.
            </span>
            <Link
              href="/privacy-policy/"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="transition-colors hover:text-white"
            >
              Terms and Conditions
            </Link>
          </div>
          <div>
            Designed &amp; Developed by{" "}
            <a
              href={siteConfig.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#7ADAF0] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {siteConfig.credit.label}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
