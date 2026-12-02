import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-3">
      <Loader2 className="text-muted-foreground size-6 animate-spin" />
      <p className="text-muted-foreground text-sm">Loading...</p>
    </main>
  );
}
