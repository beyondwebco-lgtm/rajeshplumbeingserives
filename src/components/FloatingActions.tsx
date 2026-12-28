"use client";

import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  getTelHref,
  getWhatsAppUrl,
  hasValidPhone,
  hasValidWhatsApp,
  siteConfig,
} from "@/config/site";

export function FloatingActions() {
  const phoneAvailable = hasValidPhone();
  const whatsappAvailable = hasValidWhatsApp();

  const availableMobileCount =
    1 + (phoneAvailable ? 1 : 0) + (whatsappAvailable ? 1 : 0);

  return (
    <>
      {/* Desktop right-side floating contact buttons (hidden when unavailable) */}
      {(phoneAvailable || whatsappAvailable) && (
        <div
          aria-label="Quick contact actions"
          className="fixed bottom-6 right-5 z-40 hidden flex-col gap-3 lg:flex"
        >
          {whatsappAvailable && (
            <a
              href={getWhatsAppUrl(
                `Hello ${siteConfig.businessName}, I would like to enquire about plumbing services.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-200 hover:scale-105 hover:bg-[#1FB858]"
            >
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </a>
          )}
          {phoneAvailable && (
            <a
              href={getTelHref()}
              aria-label="Call Rajesh Plumbing Services"
              className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#007CC3] text-white shadow-lg shadow-[#007CC3]/30 transition-all duration-200 hover:scale-105 hover:bg-[#082B50]"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {/* Mobile fixed bottom action bar */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4E4F0] bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(8,43,80,0.08)] backdrop-blur-md lg:hidden"
      >
        <div
          className={`mx-auto grid max-w-lg gap-2 ${
            availableMobileCount === 3
              ? "grid-cols-3"
              : availableMobileCount === 2
              ? "grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {phoneAvailable && (
            <a
              href={getTelHref()}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#007CC3] px-3 py-2.5 text-xs font-semibold text-white transition-colors active:bg-[#082B50]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          )}

          {whatsappAvailable && (
            <a
              href={getWhatsAppUrl(
                `Hello ${siteConfig.businessName}, I would like to enquire about plumbing services.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-semibold text-white transition-colors active:bg-[#1FB858]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}

          <a
            href={siteConfig.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D4E4F0] bg-[#F2F8FC] px-3 py-2.5 text-xs font-semibold text-[#082B50] transition-colors active:bg-[#E8F2F9]"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#007CC3]" aria-hidden="true" />
            <span>Directions</span>
          </a>
        </div>
      </nav>
    </>
  );
}
