import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Brand logo using the official Rajesh Plumbing Services artwork:
 * dark-navy/blue mark for light backgrounds, crisp white/blue variant for dark backgrounds.
 */
export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/#home"
      className={`inline-flex items-center focus-visible:rounded-lg ${className}`}
      aria-label={`${siteConfig.businessName} — Go to homepage`}
    >
      <Image
        src={isLight ? "/images/logo-light.webp" : "/images/logo.webp"}
        alt={siteConfig.businessName}
        width={840}
        height={230}
        priority={!isLight}
        className={`h-10 w-auto transition-opacity duration-200 hover:opacity-90 sm:h-11 ${
          isLight ? "max-w-[205px] object-contain object-left" : ""
        }`}
      />
    </Link>
  );
}
