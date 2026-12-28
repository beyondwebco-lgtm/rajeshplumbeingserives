export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon:
    | "Droplets"
    | "Waves"
    | "ShowerHead"
    | "UtensilsCrossed"
    | "Pipette"
    | "Wrench"
    | "Cylinder"
    | "Gauge"
    | "GitBranch"
    | "ClipboardCheck";
  image: string;
  imageAlt: string;
  category: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "Droplet"
    | "AlertCircle"
    | "Waves"
    | "ArrowDownCircle"
    | "Gauge"
    | "RefreshCw"
    | "Overflow"
    | "Wrench";
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "MessageSquare"
    | "Sparkles"
    | "CheckCircle2"
    | "MessagesSquare"
    | "Building2"
    | "HeartHandshake";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "PhoneCall" | "ClipboardList" | "Wrench" | "CheckCheck";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Centralized Business Configuration
 * -----------------------------------
 * Update contact numbers, email, timings, canonical domain, services,
 * service areas, and social links here before launch.
 *
 * Leave phoneNumber / whatsappNumber / email / businessHours / siteUrl empty
 * until confirmed by the business owner. Unavailable contact actions are
 * automatically hidden and WhatsApp form submission stays disabled until a
 * valid numeric WhatsApp number is supplied (e.g. "919876543210").
 */
export const siteConfig = {
  businessName: "Rajesh Plumbing Services",
  shortName: "Rajesh Plumbing",
  industry: "Plumbing Services",
  tagline: "Reliable Plumbing Solutions for Your Home & Business",
  description:
    "From leaking pipes and blocked drains to bathroom fittings and plumbing installations, Rajesh Plumbing Services helps you find practical solutions to your everyday plumbing needs in Hyderabad.",

  // Set your live domain (e.g. "https://rajeshplumbingservices.com") when confirmed.
  // Canonical URLs are only emitted once this value is configured.
  siteUrl: "",

  // Address & Coordinates
  address: {
    street: "1/59/106, Street No. 7, Kalapuram Basti",
    area: "Kalapuram Basti",
    city: "Hyderabad",
    state: "Telangana",
    postalCode: "500049",
    country: "India",
    countryCode: "IN",
    full: "1/59/106, Street No. 7, Kalapuram Basti, Hyderabad, Telangana – 500049, India.",
    singleLine:
      "1/59/106, Street No. 7, Kalapuram Basti, Hyderabad, Telangana 500049, India",
  },
  coordinates: {
    latitude: 17.4985613,
    longitude: 78.3643297,
  },
  maps: {
    directionsUrl: "https://www.google.com/maps?q=17.4985613,78.3643297",
    embedUrl:
      "https://maps.google.com/maps?q=17.4985613,78.3643297&z=16&output=embed",
  },

  // Contact Details — leave empty until confirmed by the business owner
  contact: {
    phoneDisplay: "", // e.g. "+91 98765 43210"
    phoneHref: "", // e.g. "+919876543210"
    whatsappNumber: "", // Digits with country code, no "+" or spaces, e.g. "919876543210"
    whatsappDisplay: "", // e.g. "+91 98765 43210"
    email: "", // e.g. "hello@example.com"
    timings: "", // e.g. "Mon–Sun, 8:00 AM – 8:00 PM"
    placeholders: {
      phone: "To be provided",
      whatsapp: "To be provided",
      email: "To be provided",
      timings: "To be confirmed",
    },
  },

  // Optional Social Media Links — leave empty until confirmed
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },

  // Designer / Developer credit
  credit: {
    label: "Beyond Webco",
    url: "https://beyondwebco.com",
  },

  // Navigation
  navLinks: [
    { label: "Home", href: "/#home" },
    { label: "About Us", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Service Areas", href: "/#service-areas" },
    { label: "Contact Us", href: "/#contact" },
  ],

  // Hero Slider (3 photographs)
  heroSlides: [
    {
      id: "kitchen-sink",
      image: "/images/hero-kitchen-sink.webp",
      imageAlt:
        "Plumber repairing a modern residential kitchen sink with professional wrench tools",
      caption: "Kitchen Sink & Drainage Repairs",
    },
    {
      id: "bathroom-fittings",
      image: "/images/hero-bathroom-fittings.webp",
      imageAlt:
        "Professional plumbing technician installing modern chrome bathroom shower and basin fittings",
      caption: "Bathroom Fittings Installation",
    },
    {
      id: "water-pipes",
      image: "/images/hero-pipe-repair.webp",
      imageAlt:
        "Plumbing technician inspecting and repairing neatly aligned water supply pipelines",
      caption: "Water Pipe Inspection & Repair",
    },
  ] as HeroSlide[],

  // Hero Highlights
  heroHighlights: [
    "Residential Plumbing",
    "Commercial Plumbing",
    "Repair & Installation",
  ],

  // Proposed Service Catalogue (confirm or remove entries before launch)
  services: [
    {
      id: "pipe-leakage-repair",
      title: "Pipe Leakage Repair",
      shortTitle: "Pipe Leakage",
      description:
        "Inspection and repair of leaking pipes, damaged connections and water supply lines.",
      icon: "Droplets",
      image: "/images/service-pipe-leakage.webp",
      imageAlt:
        "Close-up of a plumber repairing a leaking pipe joint with sealant tape and a wrench",
      category: "Repairs",
    },
    {
      id: "drain-cleaning",
      title: "Drain Cleaning",
      shortTitle: "Drain Cleaning",
      description:
        "Assistance with blocked drains, overflowing sinks and drainage problems.",
      icon: "Waves",
      image: "/images/service-drain-cleaning.webp",
      imageAlt:
        "Plumber clearing a blocked stainless steel kitchen sink drain using a plumbing auger",
      category: "Drainage",
    },
    {
      id: "bathroom-plumbing",
      title: "Bathroom Plumbing",
      shortTitle: "Bathroom Plumbing",
      description:
        "Plumbing repairs and installation of bathroom taps, showers, basins and sanitary fittings.",
      icon: "ShowerHead",
      image: "/images/service-bathroom-plumbing.webp",
      imageAlt:
        "Modern residential bathroom featuring chrome rain shower, wall mixer, and ceramic basin fittings",
      category: "Installations",
    },
    {
      id: "kitchen-plumbing",
      title: "Kitchen Plumbing",
      shortTitle: "Kitchen Plumbing",
      description:
        "Kitchen sink installation, leaking tap repairs, drainage issues and water connections.",
      icon: "UtensilsCrossed",
      image: "/images/service-kitchen-plumbing.webp",
      imageAlt:
        "Modern kitchen sink with gooseneck chrome faucet and neat water supply connections",
      category: "Installations",
    },
    {
      id: "tap-faucet-installation",
      title: "Tap & Faucet Installation",
      shortTitle: "Tap & Faucet",
      description:
        "Installation, replacement and repair of taps, faucets and other plumbing fixtures.",
      icon: "Pipette",
      image: "/images/service-tap-faucet.webp",
      imageAlt:
        "Plumber installing a new chrome basin mixer faucet on a white ceramic washbasin",
      category: "Fixtures",
    },
    {
      id: "toilet-repair-installation",
      title: "Toilet Repair & Installation",
      shortTitle: "Toilet Repair",
      description:
        "Assistance with toilet blockages, flushing problems, leakage and sanitary fixture installation.",
      icon: "Wrench",
      image: "/images/service-toilet-repair.webp",
      imageAlt:
        "Clean modern bathroom sanitary toilet fixture with chrome dual-flush panel",
      category: "Sanitary",
    },
    {
      id: "water-tank-plumbing",
      title: "Water Tank Plumbing",
      shortTitle: "Water Tank",
      description:
        "Water tank inlet and outlet connections, overflow pipe repairs and related plumbing work.",
      icon: "Cylinder",
      image: "/images/service-water-tank.webp",
      imageAlt:
        "Residential overhead water storage tank with fitted CPVC inlet, outlet, and overflow pipes",
      category: "Water Systems",
    },
    {
      id: "water-motor-pump-connections",
      title: "Water Motor & Pump Connections",
      shortTitle: "Motor & Pump",
      description:
        "Plumbing connections and water supply system assistance for residential properties.",
      icon: "Gauge",
      image: "/images/service-water-pump.webp",
      imageAlt:
        "Domestic water pump motor connected neatly to CPVC water supply pipes and valves",
      category: "Water Systems",
    },
    {
      id: "pipeline-installation",
      title: "Pipeline Installation",
      shortTitle: "Pipelines",
      description:
        "Installation and replacement of water supply and drainage pipelines.",
      icon: "GitBranch",
      image: "/images/service-pipeline-installation.webp",
      imageAlt:
        "Newly aligned CPVC water supply pipelines with brass elbows and shut-off valves along a utility wall",
      category: "Installations",
    },
    {
      id: "general-plumbing-maintenance",
      title: "General Plumbing Maintenance",
      shortTitle: "Maintenance",
      description:
        "Inspection and maintenance to identify and address common plumbing problems.",
      icon: "ClipboardCheck",
      image: "/images/service-general-maintenance.webp",
      imageAlt:
        "Organized plumbing maintenance tools including pipe wrenches, fittings, and sealant tape",
      category: "Maintenance",
    },
  ] as ServiceItem[],

  // Common Plumbing Problems
  commonProblems: [
    {
      id: "leaking-taps",
      title: "Leaking taps",
      description:
        "Constant dripping taps that waste water and disturb daily routines.",
      icon: "Droplet",
    },
    {
      id: "pipe-leakage",
      title: "Water leakage from pipes",
      description:
        "Damp walls, dripping joints or visible cracks in supply pipelines.",
      icon: "AlertCircle",
    },
    {
      id: "blocked-sinks",
      title: "Blocked kitchen sinks",
      description:
        "Slow-draining or overflowing sinks caused by grease and debris buildup.",
      icon: "Waves",
    },
    {
      id: "bathroom-drainage",
      title: "Bathroom drainage problems",
      description:
        "Pooling shower water or clogged floor drains needing careful clearing.",
      icon: "ArrowDownCircle",
    },
    {
      id: "low-water-pressure",
      title: "Low water pressure",
      description:
        "Weak water flow from taps or showers affecting comfort across floors.",
      icon: "Gauge",
    },
    {
      id: "toilet-flushing",
      title: "Toilet flushing issues",
      description:
        "Weak flush mechanisms, running cisterns or recurring toilet blockages.",
      icon: "RefreshCw",
    },
    {
      id: "water-tank-overflow",
      title: "Water tank overflow",
      description:
        "Faulty float valves, loose overflow pipes or leaking tank connections.",
      icon: "Overflow",
    },
    {
      id: "damaged-fittings",
      title: "Damaged plumbing fittings",
      description:
        "Worn-out showers, broken angle valves, hoses and loose sanitary fixtures.",
      icon: "Wrench",
    },
  ] as ProblemItem[],

  // Why Choose Us (no unsupported guarantees)
  whyChooseUs: [
    {
      id: "convenient-enquiries",
      title: "Convenient Service Enquiries",
      description:
        "Reach out easily through our structured enquiry form, phone call or WhatsApp once live contact details are updated.",
      icon: "MessageSquare",
    },
    {
      id: "attention-to-workmanship",
      title: "Attention to Workmanship",
      description:
        "Careful handling of fittings, joints and pipelines so everyday plumbing work stays neat and practical.",
      icon: "Sparkles",
    },
    {
      id: "practical-solutions",
      title: "Practical Plumbing Solutions",
      description:
        "Focused on diagnosing the actual issue and recommending sensible repairs or replacements.",
      icon: "CheckCircle2",
    },
    {
      id: "clear-communication",
      title: "Clear Communication",
      description:
        "Straightforward discussion of the plumbing issue, scope of work and required fittings before starting.",
      icon: "MessagesSquare",
    },
    {
      id: "residential-commercial",
      title: "Residential and Commercial Assistance",
      description:
        "Plumbing support tailored for independent homes, apartments, offices and commercial spaces.",
      icon: "Building2",
    },
    {
      id: "customer-focused",
      title: "Customer-Focused Approach",
      description:
        "Respectful service visits centered around keeping your living or working space tidy and usable.",
      icon: "HeartHandshake",
    },
  ] as ValueItem[],

  // 4-Step Process
  processSteps: [
    {
      number: "01",
      title: "Contact Us",
      description:
        "Share your plumbing issue through a phone call or WhatsApp.",
      icon: "PhoneCall",
    },
    {
      number: "02",
      title: "Explain the Problem",
      description:
        "Provide details about the issue and your location.",
      icon: "ClipboardList",
    },
    {
      number: "03",
      title: "Inspection & Repair",
      description:
        "Arrange a suitable visit to inspect the problem and discuss the required work.",
      icon: "Wrench",
    },
    {
      number: "04",
      title: "Service Completion",
      description:
        "Complete the agreed plumbing work and check the affected fittings or connections.",
      icon: "CheckCheck",
    },
  ] as ProcessStep[],

  // Proposed Coverage Areas (confirm availability before publishing)
  serviceAreas: [
    { name: "Kalapuram Basti", primary: true },
    { name: "Miyapur", primary: true },
    { name: "Madinaguda", primary: false },
    { name: "Hafeezpet", primary: false },
    { name: "Chandanagar", primary: false },
    { name: "Lingampally", primary: false },
    { name: "Kukatpally", primary: false },
    { name: "Nizampet", primary: false },
    { name: "Kondapur", primary: false },
    { name: "Nearby Hyderabad locations", primary: false },
  ],

  // Representative Gallery (illustrative images — replace with actual project photos before labelling as completed work)
  galleryItems: [
    {
      id: "gallery-pipe-repair",
      title: "Pipe Repair Work",
      category: "Pipe Repair",
      image: "/images/service-pipe-leakage.webp",
      imageAlt:
        "Illustrative photograph of pipe joint sealing and water leakage repair work",
      note: "Representative service image",
    },
    {
      id: "gallery-bathroom-plumbing",
      title: "Bathroom Plumbing",
      category: "Bathroom",
      image: "/images/service-bathroom-plumbing.webp",
      imageAlt:
        "Illustrative photograph of modern bathroom shower and washbasin plumbing fittings",
      note: "Representative service image",
    },
    {
      id: "gallery-kitchen-sink",
      title: "Kitchen Sink Installation",
      category: "Kitchen",
      image: "/images/service-kitchen-plumbing.webp",
      imageAlt:
        "Illustrative photograph of a modern stainless steel kitchen sink and faucet setup",
      note: "Representative service image",
    },
    {
      id: "gallery-sanitary-fittings",
      title: "Sanitary Fittings",
      category: "Sanitary",
      image: "/images/service-toilet-repair.webp",
      imageAlt:
        "Illustrative photograph of clean modern ceramic sanitary toilet fittings",
      note: "Representative service image",
    },
    {
      id: "gallery-drain-cleaning",
      title: "Drain Cleaning",
      category: "Drainage",
      image: "/images/service-drain-cleaning.webp",
      imageAlt:
        "Illustrative photograph of clearing a blocked residential kitchen sink drain",
      note: "Representative service image",
    },
    {
      id: "gallery-pipeline-installation",
      title: "Water Pipeline Installation",
      category: "Pipelines",
      image: "/images/service-pipeline-installation.webp",
      imageAlt:
        "Illustrative photograph of newly mounted CPVC water supply pipelines and valves",
      note: "Representative service image",
    },
    {
      id: "gallery-plumbing-equipment",
      title: "Plumbing Equipment",
      category: "Equipment",
      image: "/images/service-general-maintenance.webp",
      imageAlt:
        "Illustrative photograph of professional plumbing tools and brass connectors",
      note: "Representative service image",
    },
    {
      id: "gallery-water-tank",
      title: "Water Tank Connections",
      category: "Water Systems",
      image: "/images/service-water-tank.webp",
      imageAlt:
        "Illustrative photograph of rooftop overhead water tank inlet and outlet plumbing",
      note: "Representative service image",
    },
  ] as GalleryItem[],

  // Frequently Asked Questions (no fixed prices, timings, or guarantees)
  faqs: [
    {
      id: "faq-services",
      question: "What plumbing services do you provide?",
      answer:
        "Our proposed service catalogue covers everyday residential and commercial needs such as pipe leakage repair, drain cleaning, bathroom and kitchen plumbing, tap and faucet installation, toilet repair and installation, water tank plumbing, water motor and pump connections, pipeline installation, and general maintenance. Availability of specific tasks can be confirmed when you enquire.",
    },
    {
      id: "faq-residential",
      question: "Do you provide residential plumbing services?",
      answer:
        "Yes. Rajesh Plumbing Services focuses on practical plumbing solutions for independent houses, apartments and gated communities, as well as offices and commercial properties in Hyderabad.",
    },
    {
      id: "faq-whatsapp",
      question: "Can I book a plumber through WhatsApp?",
      answer:
        "Once the official business WhatsApp number is configured on this website, you will be able to fill out the service enquiry form and send all your issue details directly over WhatsApp in one click.",
    },
    {
      id: "faq-leaking-pipes",
      question: "Do you repair leaking pipes?",
      answer:
        "Yes, pipe leakage inspection and repair are core parts of our plumbing assistance—including dripping joints, damaged water supply lines, wall-mounted connectors and under-sink leaks.",
    },
    {
      id: "faq-blocked-drains",
      question: "Do you handle blocked drains?",
      answer:
        "Yes, you can enquire for help with slow or blocked kitchen sinks, bathroom floor drains and related drainage issues. Please share a brief description of the blockage when contacting us.",
    },
    {
      id: "faq-cost",
      question: "How much does a plumbing service cost?",
      answer:
        "Service charges depend on the type of plumbing issue, site inspection, labour involved and any replacement fittings or materials required. We discuss the expected scope and cost with you after understanding the problem rather than listing unverified fixed prices online.",
    },
    {
      id: "faq-areas",
      question: "Which areas in Hyderabad do you serve?",
      answer:
        "Rajesh Plumbing Services is located in Kalapuram Basti, Hyderabad – 500049. Proposed coverage includes Kalapuram Basti, Miyapur, Madinaguda, Hafeezpet, Chandanagar, Lingampally, Kukatpally, Nizampet, Kondapur and nearby areas. Please contact us to confirm availability at your exact address.",
    },
    {
      id: "faq-urgent",
      question: "Can I request an urgent plumbing visit?",
      answer:
        "You are welcome to mention the urgency of your issue in your enquiry or when calling. Visit availability depends on the current schedule and location, and will be confirmed directly with you before any appointment is set.",
    },
  ] as FaqItem[],

  // SEO Keywords
  keywords: [
    "Rajesh Plumbing Services",
    "Plumber in Hyderabad",
    "Plumber in Miyapur",
    "Plumbing services in Kalapuram Basti",
    "Pipe leakage repair in Hyderabad",
    "Bathroom plumbing services",
    "Kitchen plumbing services",
    "Drain cleaning services",
    "Local plumber in Hyderabad",
  ],
};

// Utility helpers for contact availability
export function hasValidPhone(): boolean {
  const digits = siteConfig.contact.phoneHref.replace(/\D/g, "");
  return digits.length >= 10;
}

export function hasValidWhatsApp(): boolean {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return digits.length >= 10;
}

export function hasValidEmail(): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contact.email.trim());
}

export function hasValidTimings(): boolean {
  return siteConfig.contact.timings.trim().length > 0;
}

export function hasValidSiteUrl(): boolean {
  return /^https?:\/\/.+/.test(siteConfig.siteUrl.trim());
}

export function getTelHref(): string {
  const cleaned = siteConfig.contact.phoneHref.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function getWhatsAppUrl(message?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryMessage(data: {
  fullName: string;
  mobile: string;
  service: string;
  location: string;
  description: string;
  preferredDate: string;
}): string {
  return [
    `Hello ${siteConfig.businessName},`,
    "",
    "I would like to request a plumbing service enquiry:",
    `• Name: ${data.fullName.trim()}`,
    `• Mobile: ${data.mobile.trim()}`,
    `• Service: ${data.service.trim()}`,
    `• Location: ${data.location.trim()}`,
    `• Preferred Date: ${data.preferredDate.trim()}`,
    `• Issue Details: ${data.description.trim()}`,
    "",
    "Please confirm availability and next steps. Thank you.",
  ].join("\n");
}
