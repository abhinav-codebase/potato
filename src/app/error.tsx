"use client";

import { Button } from "@/shared/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-muted-foreground text-sm font-medium">
        Something went wrong
      </p>

      <h1 className="text-3xl font-semibold tracking-tight">
        An unexpected error occurred
      </h1>

      <p className="text-muted-foreground max-w-md">
        We couldn&apos;t load this page. Please try again.
      </p>

      <Button onClick={() => reset()}>Try again</Button>
    </main>
  );
}
