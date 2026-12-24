"use client";

import { useId } from "react";
import { cn } from "../../lib/utils";

export const COMMERCE_BRAND_NAME = "电商智能运营工作台";
export const COMMERCE_BRAND_EN = "Agentic Commerce";

/**
 * The Agentic Commerce mark: a storefront awning over a rising growth arrow.
 * Drawn inline so the mark works everywhere without an image request and
 * stays crisp at every size.
 */
export function CommerceMark({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  const gradientId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label={COMMERCE_BRAND_NAME}
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#12805c" />
          <stop offset="0.55" stopColor="#0f6b4f" />
          <stop offset="1" stopColor="#0a3f31" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradientId})`} />
      <path
        d="M14 26.5 18.4 15.5C18.9 14.3 20 13.5 21.3 13.5H42.7C44 13.5 45.1 14.3 45.6 15.5L50 26.5"
        stroke="#F6E7C8"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 26.5h36v3.2a6 6 0 0 1-12 0 6 6 0 0 1-12 0 6 6 0 0 1-12 0v-3.2Z"
        fill="#F6E7C8"
        fillOpacity="0.92"
      />
      <path
        d="M17.5 32.5v15.2c0 1.6 1.3 2.9 2.9 2.9h12.2"
        stroke="#F6E7C8"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m31.5 43.2 8.2-8.2 4.3 4.3L52 31.3"
        stroke="#F5B24C"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45.6 31.2H52v6.4"
        stroke="#F5B24C"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CommerceLockup({
  className,
  markClassName,
  tone = "dark",
}: {
  className?: string;
  markClassName?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <CommerceMark className={cn("size-8", markClassName)} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[15px] font-semibold tracking-tight",
            tone === "light" ? "text-[#f6f3ea]" : "text-[#14201b]",
          )}
        >
          {COMMERCE_BRAND_NAME}
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium tracking-[0.16em] uppercase",
            tone === "light" ? "text-[#a9c9bc]" : "text-[#5f7269]",
          )}
        >
          {COMMERCE_BRAND_EN}
        </span>
      </span>
    </span>
  );
}
