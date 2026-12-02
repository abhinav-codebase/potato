"use client";

import { Button } from "@/shared/components/ui/button";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
        <p className="text-muted-foreground text-sm font-medium">
          Critical error
        </p>

        <h1 className="text-3xl font-semibold tracking-tight">
          Something went wrong!
        </h1>

        <p className="text-muted-foreground max-w-md">
          An unexpected application error occurred. Please try again.
        </p>

        <Button onClick={() => reset()}>Try again</Button>
      </body>
    </html>
  );
}
