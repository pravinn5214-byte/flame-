"use client";

import React, { useEffect } from "react";
import { FlameButton } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-[#09090a] px-6 py-32 text-center text-white">
      <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#f21d26] uppercase">
        Something Interrupted
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold uppercase sm:text-6xl">
        Resetting Stage.
      </h1>
      <p className="mt-4 max-w-md font-body text-sm text-white/65">
        A temporary glitch occurred while loading this view. Try refreshing below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <FlameButton onClick={() => reset()} variant="primary" size="md">
          Try Again
        </FlameButton>
        <FlameButton href="/" variant="outline-light" size="md">
          Back Home
        </FlameButton>
      </div>
    </section>
  );
}
