import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_INFO } from "@/data/flame";
import { Eyebrow, RedRule } from "@/components/ui/MotionPrimitives";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="bg-[#09090a] pb-16 pt-36 text-white md:pb-20 md:pt-44">
        <div className="mx-auto max-w-[1040px] px-6 md:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-[#f21d26]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back Home</span>
          </Link>
          <div className="mt-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight uppercase sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <RedRule className="mt-7 w-24" />
            <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/70">
              {intro}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f4ebdd] py-16 text-[#111111] md:py-24">
        <div className="mx-auto max-w-[1040px] px-6 md:px-10">
          <div className="space-y-10 border border-[#111111]/12 bg-[#fffaf3] p-8 md:p-12">
            {sections.map((sec, idx) => (
              <div
                key={sec.heading}
                className={idx > 0 ? "border-t border-[#111111]/10 pt-8" : ""}
              >
                <h2 className="font-display text-xl font-bold uppercase text-[#111111]">
                  <span className="mr-3 text-sm text-[#f21d26]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3 font-body text-sm leading-relaxed text-[#111111]/75 md:text-base">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-[#111111]/10 pt-8 font-body text-xs text-[#111111]/60">
              Questions? Contact{" "}
              <a
                href={SITE_INFO.emailHref}
                className="font-semibold text-[#f21d26] underline"
              >
                {SITE_INFO.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE_INFO.phoneHref}
                className="font-semibold text-[#111111] underline"
              >
                {SITE_INFO.phone}
              </a>{" "}
              ({SITE_INFO.address}).
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
