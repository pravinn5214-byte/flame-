import React from "react";
import { FlameButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[82vh] flex-col items-center justify-center bg-[#09090a] px-6 py-32 text-center text-white">
      <p className="font-display text-xs font-semibold tracking-[0.3em] text-[#f21d26] uppercase">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-6xl font-bold tracking-[-0.04em] uppercase sm:text-8xl">
        Off Stage.
      </h1>
      <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-white/65">
        The page you&apos;re looking for isn&apos;t in this production deck. Head back to our
        main stage or explore our portfolio.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <FlameButton href="/" variant="primary" size="md">
          Back To Home
        </FlameButton>
        <FlameButton href="/work" variant="outline-light" size="md">
          Explore Work
        </FlameButton>
      </div>
    </section>
  );
}
