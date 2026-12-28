import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { hasValidSiteUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for using the ${siteConfig.businessName} website in Hyderabad.`,
  alternates: hasValidSiteUrl()
    ? { canonical: "/terms-and-conditions/" }
    : undefined,
};

export default function TermsPage() {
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
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-[#4A6075]">
            {siteConfig.businessName} &bull; Hyderabad, Telangana
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4A6075] sm:text-base">
            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                1. General Information
              </h2>
              <p className="mt-2">
                Content on this website is provided for general information
                about plumbing services offered or proposed by{" "}
                {siteConfig.businessName}. Service availability, scope of work,
                timings and coverage areas are subject to direct confirmation.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                2. Enquiries &amp; Appointments
              </h2>
              <p className="mt-2">
                Submitting a plumbing enquiry does not create a confirmed
                booking or service contract. Visit scheduling and required work
                are finalized only after direct communication and mutual
                agreement.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                3. Pricing &amp; Materials
              </h2>
              <p className="mt-2">
                Plumbing repair or installation costs depend on site inspection,
                the nature of the issue, labour and any spare parts or fittings
                needed. Exact charges should be discussed and agreed upon prior
                to starting work.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                4. Representative Photographs
              </h2>
              <p className="mt-2">
                Images displayed in the service catalogue and gallery are
                illustrative photographs used to represent plumbing categories
                and do not imply specific completed client projects unless
                explicitly labelled.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                5. External Links
              </h2>
              <p className="mt-2">
                This website may link to third-party platforms such as Google
                Maps and WhatsApp. {siteConfig.businessName} is not responsible
                for the content or availability of external websites.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold text-[#082B50]">
                6. Business Address
              </h2>
              <p className="mt-2">{siteConfig.address.full}</p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
