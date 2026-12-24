"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { DIVISIONS, LEGAL_LINKS, NAV_LINKS, SITE_INFO } from "@/data/flame";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#09090a] text-white">
      {/* Subtle top red hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#f21d26] via-[#f21d26]/40 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-12 md:px-10 md:pb-10 md:pt-20 lg:px-14">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:gap-12 md:pb-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/brand/flame-logo-light.png"
                alt="Flame Collectivex"
                className="h-11 w-auto object-contain md:h-12"
              />
            </Link>
            <p className="mt-6 max-w-md font-body text-sm leading-relaxed text-white/65">
              &ldquo;{SITE_INFO.name} — {SITE_INFO.statement}&rdquo;
            </p>
            <p className="mt-3 font-display text-[11px] tracking-[0.26em] text-[#f21d26] uppercase">
              {SITE_INFO.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Flame Collectivex, I'd like to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-display text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-display text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{SITE_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/40 uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-white/75 transition-colors hover:text-[#f21d26]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/40 uppercase">
              Divisions
            </h3>
            <ul className="mt-5 space-y-3">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    href="/capabilities"
                    className="flex items-center gap-2 font-body text-sm text-white/75 transition-colors hover:text-[#f21d26]"
                  >
                    <span className="font-display text-[10px] text-[#f21d26]">
                      {div.number}
                    </span>
                    <span>{div.shortTitle}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/40 uppercase">
              Chennai Studio
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f21d26]" />
                <span className="leading-relaxed">{SITE_INFO.address}</span>
              </li>
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#f21d26]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#f21d26]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Statement + Copyright + Legal Links */}
        <div className="flex flex-col items-start justify-between gap-6 pt-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="font-display text-xs tracking-[0.18em] text-white/50 uppercase">
              © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-xs text-white/45">
              <span>Teynampet, Chennai · Tamil Nadu, India</span>
              <span className="text-white/20">|</span>
              {LEGAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-[#f21d26]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="group inline-flex items-center gap-2 border border-white/15 px-4 py-2 font-display text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:border-[#f21d26] hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
