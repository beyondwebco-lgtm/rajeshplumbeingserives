import Link from "next/link";
import { ArrowLeft, Droplets, Home } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#F2F8FC] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#D4E4F0] bg-white p-10 text-center shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E0F5FB] text-[#007CC3]">
          <Droplets className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="mt-6 font-heading text-sm font-bold uppercase tracking-[0.16em] text-[#007CC3]">
          Error 404
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#082B50]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4A6075] sm:text-base">
          The page you are looking for could not be found on{" "}
          {siteConfig.businessName}. Let&apos;s get you back to our services.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#007CC3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#082B50]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/#services"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4E4F0] bg-[#F2F8FC] px-5 py-3 text-sm font-semibold text-[#082B50] transition-colors hover:border-[#007CC3] hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
