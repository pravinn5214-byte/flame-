"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/flame";
import { EASE_CINEMA } from "@/components/ui/MotionPrimitives";

const LANDING_ROUTES = ["/", "/about", "/services", "/work", "/approach", "/faqs"];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePath, setActivePath] = useState(pathname);

  useEffect(() => {
    setActivePath(pathname);
  }, [pathname]);

  useEffect(() => {
    const onActive = (e: Event) => {
      const next = (e as CustomEvent<{ path: string }>).detail?.path;
      if (next) setActivePath(next);
    };
    window.addEventListener("flame:active-path", onActive);
    return () => window.removeEventListener("flame:active-path", onActive);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isOnLandingCanvas = LANDING_ROUTES.includes(pathname);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (isOnLandingCanvas && LANDING_ROUTES.includes(href)) {
      e.preventDefault();
      setActivePath(href);
      window.history.pushState(null, "", href);
      window.dispatchEvent(
        new CustomEvent("flame:navigate-section", { detail: { href } })
      );
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return activePath === "/";
    if (href === "/work" && activePath.startsWith("/our-work")) return true;
    if (href === "/about" && activePath.startsWith("/story")) return true;
    if (href === "/services" && activePath.startsWith("/capabilities")) return true;
    if (href === "/approach" && activePath.startsWith("/methodology")) return true;
    return activePath.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "border-b border-white/10 bg-[#09090a]/95 py-3.5 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#09090a]/80 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          <Link
            href="/"
            onClick={(e) => handleLinkClick(e, "/")}
            aria-label="Flame Collectivex Home"
            className="relative z-10 flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
          >
            <img
              src="/images/brand/flame-logo-light.png"
              alt="Flame Collectivex"
              className="h-8 w-auto object-contain md:h-9"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative py-1 font-display text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
                    active ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-rule"
                      className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#f21d26]"
                      transition={{ duration: 0.35, ease: EASE_CINEMA }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="group hidden items-center gap-2 border border-[#f21d26] bg-[#f21d26] px-5 py-2.5 font-display text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#111111] lg:inline-flex"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#f21d26] hover:text-[#f21d26] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_CINEMA }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain bg-[#09090a] px-6 pb-8 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-white/10">
              {NAV_LINKS.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.035 * idx, duration: 0.28, ease: EASE_CINEMA }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`flex items-baseline justify-between border-b border-white/10 py-3.5 font-display text-xl font-semibold tracking-tight uppercase sm:py-5 sm:text-2xl ${
                        active ? "text-[#f21d26]" : "text-white hover:text-[#f21d26]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-sans text-xs tracking-[0.2em] text-white/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#f21d26] px-6 py-4 font-display text-xs font-semibold tracking-[0.22em] text-white uppercase"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
                <a href={SITE_INFO.phoneHref} className="hover:text-white">
                  {SITE_INFO.phone}
                </a>
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f21d26]"
                >
                  {SITE_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
