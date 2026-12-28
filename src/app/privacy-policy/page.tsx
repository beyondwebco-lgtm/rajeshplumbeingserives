import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { hasValidSiteUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.businessName}, located in Kalapuram Basti, Hyderabad, Telangana.`,
  alternates: hasValidSiteUrl()
    ? { canonical: "/privacy-policy/" }
    : undefined,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F2F8FC] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#007CC3] transition-colors hover:text-[#082B50]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <article className="mt-6 rounded-3xl border border-[#D4E4F0] bg-white p-7 shadow-sm sm:p-12">
          <h1 className="font-heading text-3xl font-extrabold text-[#082B50] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#4A6075]">
            {siteConfig.businessName} &bull; Hyderabad, Telangana
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4A6075] sm:text-base">
            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                1. Overview
              </h2>
              <p className="mt-2">
                This website for {siteConfig.businessName} is a static
                informational website designed to present plumbing services and
                help customers initiate direct service enquiries.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                2. Information You Provide
              </h2>
              <p className="mt-2">
                When you fill out the service enquiry form (such as your name,
                mobile number, location, selected service, preferred date and
                issue description), this website does not transmit or store that
                data in any database or backend server. Instead, the information
                is formatted in your browser so you can choose to send it
                directly via WhatsApp once the business WhatsApp number is
                active.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                3. Third-Party Services
              </h2>
              <p className="mt-2">
                This website embeds Google Maps and links to external services
                such as Google Maps directions and WhatsApp. Your interactions
                with those third-party services are governed by their respective
                privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                4. Cookies &amp; Analytics
              </h2>
              <p className="mt-2">
                This static website does not deploy custom tracking cookies or
                user account systems. Standard hosting logs may be collected by
                the hosting provider for performance and security purposes.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                5. Business Location &amp; Updates
              </h2>
              <p className="mt-2">
                Address: {siteConfig.address.full} This policy may be updated
                before or after launch once official contact details are
                confirmed by the business owner.
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
