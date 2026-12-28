"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Info,
  MessageCircle,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  buildEnquiryMessage,
  getWhatsAppUrl,
  hasValidWhatsApp,
  siteConfig,
} from "@/config/site";

interface FormState {
  fullName: string;
  mobile: string;
  service: string;
  location: string;
  description: string;
  preferredDate: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  mobile: "",
  service: "",
  location: "",
  description: "",
  preferredDate: "",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  const phoneDigits = values.mobile.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.mobile = "Please enter a valid 10-digit mobile number.";
  }
  if (!values.service.trim()) {
    errors.service = "Please select a plumbing service.";
  }
  if (values.location.trim().length < 3) {
    errors.location = "Please share your area or address in Hyderabad.";
  }
  if (values.description.trim().length < 10) {
    errors.description = "Please briefly describe the plumbing issue.";
  }
  if (!values.preferredDate.trim()) {
    errors.preferredDate = "Please choose a preferred service date.";
  }
  return errors;
}

export function EnquiryFormSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const whatsappConfigured = hasValidWhatsApp();

  // Listen for "Enquire Now" clicks from the Services cards
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setForm((prev) => ({ ...prev, service: custom.detail }));
        setErrors((prev) => ({ ...prev, service: undefined }));
      }
    };
    window.addEventListener("rps:select-service", handler);
    return () => window.removeEventListener("rps:select-service", handler);
  }, []);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedNotice) setSubmittedNotice(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!whatsappConfigured) {
      return;
    }

    const message = buildEnquiryMessage(form);
    const url = getWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedNotice(
      "Your WhatsApp enquiry message has been prepared in a new tab."
    );
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#007CC3]">
              <span className="h-1.5 w-6 rounded-full bg-[#00B5DF]" aria-hidden="true" />
              Service Enquiry
            </p>
            <h2
              id="enquiry-heading"
              className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#082B50] sm:text-4xl"
            >
              Book a Plumbing Service Visit
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A6075]">
              Share a few details about the plumbing problem, your location and
              a preferred date. Your enquiry is formatted directly into a
              structured WhatsApp message with no account or backend required.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "No database or tracking storage",
                  text: "Form details stay in your browser and are only placed into your WhatsApp enquiry message when you submit.",
                },
                {
                  title: "Clear details save time",
                  text: "Describing the issue helps plan the right tools and inspection before visiting.",
                },
              ].map((tip) => (
                <div
                  key={tip.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#D4E4F0] bg-[#F2F8FC] p-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#007CC3] shadow-sm">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#082B50]">
                      {tip.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A6075]">
                      {tip.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#D4E4F0] bg-[#F2F8FC] p-6 shadow-sm shadow-[#082B50]/5 sm:p-8 lg:p-10"
            >
              {!whatsappConfigured && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-[#007CC3]/30 bg-white p-4 text-sm text-[#082B50]"
                >
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#007CC3]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">
                      WhatsApp number pending confirmation
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A6075]">
                      WhatsApp submission is currently disabled until the
                      official business WhatsApp number is configured in{" "}
                      <code className="rounded bg-[#F2F8FC] px-1.5 py-0.5 text-[11px] font-medium text-[#082B50]">
                        src/config/site.ts
                      </code>
                      . You can still preview and validate the booking fields
                      below.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="enquiry-fullName"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Full Name <span className="text-[#007CC3]">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] placeholder:text-slate-400 transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Mobile Number <span className="text-[#007CC3]">*</span>
                  </label>
                  <input
                    id="enquiry-mobile"
                    name="mobile"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                    placeholder="e.g. 98765 43210"
                    aria-invalid={Boolean(errors.mobile)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] placeholder:text-slate-400 transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Select Plumbing Service */}
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Select Plumbing Service{" "}
                    <span className="text-[#007CC3]">*</span>
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => handleChange("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  >
                    <option value="">Choose a service...</option>
                    {siteConfig.services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other Plumbing Requirement">
                      Other Plumbing Requirement
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Preferred Service Date */}
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Preferred Service Date{" "}
                    <span className="text-[#007CC3]">*</span>
                  </label>
                  <input
                    id="enquiry-date"
                    name="preferredDate"
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) =>
                      handleChange("preferredDate", e.target.value)
                    }
                    aria-invalid={Boolean(errors.preferredDate)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-location"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Location <span className="text-[#007CC3]">*</span>
                  </label>
                  <input
                    id="enquiry-location"
                    name="location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    placeholder="Area / apartment / landmark in Hyderabad"
                    aria-invalid={Boolean(errors.location)}
                    className="mt-1.5 min-h-[48px] w-full rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] placeholder:text-slate-400 transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  />
                  {errors.location && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-description"
                    className="block text-sm font-semibold text-[#082B50]"
                  >
                    Description of Plumbing Issue{" "}
                    <span className="text-[#007CC3]">*</span>
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) =>
                      handleChange("description", e.target.value)
                    }
                    placeholder="Describe the leak, blockage, fitting or installation requirement..."
                    aria-invalid={Boolean(errors.description)}
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#D4E4F0] bg-white px-4 py-3 text-base text-[#0B2239] placeholder:text-slate-400 transition-colors focus:border-[#007CC3] focus:outline-none focus:ring-2 focus:ring-[#007CC3]/20 sm:text-sm"
                  />
                  {errors.description && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {submittedNotice}
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={!whatsappConfigured}
                  aria-disabled={!whatsappConfigured}
                  className={`flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-sm font-semibold transition-all duration-200 sm:text-base ${
                    whatsappConfigured
                      ? "bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 hover:-translate-y-0.5 hover:bg-[#1FB858]"
                      : "cursor-not-allowed border border-[#D4E4F0] bg-slate-200 text-slate-500"
                  }`}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Send Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
