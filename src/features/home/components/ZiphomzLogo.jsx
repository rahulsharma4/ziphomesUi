"use client";

import Link from "next/link";
import { useId } from "react";

function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

/** Bold “Z” monogram + soft home roof — clean at small sizes */
function ZiphomzMark({ size = 32, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const gid = `ziphomz-g-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <defs>
        <linearGradient
          id={gid}
          x1="6"
          y1="5"
          x2="34"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0d9488" />
          <stop offset="0.5" stopColor="#2563eb" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${gid})`} />
      <path
        d="M10 14h20M28 14L12 26M12 26h18"
        stroke="white"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 10L20 5.75L26 10H14z" fill="white" fillOpacity="0.38" />
    </svg>
  );
}

function ZiphomzWordmark({ theme = "dark", large = false, compact = false }) {
  const base = large
    ? "text-[23px] sm:text-[24px]"
    : compact
      ? "text-[17px] sm:text-[18px]"
      : "text-[20px] sm:text-[21px]";
  const zipClass = theme === "light" ? "text-white" : "text-[#0f172a]";
  const homzClass =
    theme === "light"
      ? "bg-gradient-to-r from-teal-300 via-sky-400 to-violet-300 bg-clip-text text-transparent"
      : "bg-gradient-to-r from-teal-500 via-blue-600 to-violet-600 bg-clip-text text-transparent";

  return (
    <span
      className={cn(
        "font-extrabold tracking-[-0.03em] leading-none select-none",
        base,
      )}
    >
      <span className={zipClass}>zip</span>
      <span className={homzClass}>homz</span>
    </span>
  );
}

/**
 * Ziphomz brand lockup — gradient mark + wordmark.
 * @param {{ href?: string | null; theme?: "dark" | "light"; large?: boolean; compact?: boolean; className?: string; onClick?: () => void }} props
 */
export default function ZiphomzLogo({
  href = "/",
  theme = "dark",
  large = false,
  compact = false,
  className = "",
  onClick,
}) {
  const markSize = large ? 40 : compact ? 28 : 32;
  const inner = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 sm:gap-2",
        href ? "transition-opacity hover:opacity-90" : "",
        className,
      )}
    >
      <ZiphomzMark size={markSize} className="translate-y-[0.5px]" />
      <ZiphomzWordmark theme={theme} large={large} compact={compact} />
    </span>
  );

  if (href == null || href === false) {
    return inner;
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className="inline-flex h-full shrink-0 items-center"
      aria-label="Ziphomz home"
    >
      {inner}
    </Link>
  );
}
