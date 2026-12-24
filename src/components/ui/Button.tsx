import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FlameButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "outline-light" | "outline-dark" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
  showArrow?: boolean;
}

export function FlameButton({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  external = false,
  showArrow = true,
}: FlameButtonProps) {
  const sizes = {
    sm: "px-5 py-2.5 text-[11px] tracking-[0.18em]",
    md: "px-7 py-3.5 text-xs tracking-[0.2em]",
    lg: "px-9 py-4 text-xs tracking-[0.22em]",
  };

  const variants = {
    primary:
      "bg-[#f21d26] text-white border border-[#f21d26] hover:bg-white hover:text-[#111111] hover:border-white",
    "outline-light":
      "bg-transparent text-white border border-white/35 hover:border-[#f21d26] hover:bg-[#f21d26] hover:text-white",
    "outline-dark":
      "bg-transparent text-[#111111] border border-[#111111]/30 hover:border-[#f21d26] hover:bg-[#f21d26] hover:text-white",
    dark:
      "bg-[#111111] text-white border border-[#111111] hover:bg-[#f21d26] hover:border-[#f21d26]",
  };

  const base = `group relative inline-flex items-center justify-center gap-3 font-display font-semibold uppercase transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090a] disabled:cursor-not-allowed disabled:opacity-50 ${sizes[size]} ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={base}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={base}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base}>
      {inner}
    </button>
  );
}
