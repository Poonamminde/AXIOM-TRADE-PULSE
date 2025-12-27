"use client";

import { TokenTable } from "@/components/tokens/token-table";
import PulseToolbar from "@/components/tokens/pulse-toolbar";


export default function Home() {
  return (
    <div className="h-full bg-background flex flex-col overflow-hidden">
      <main className="container p-[24px] flex flex-col gap-4 h-full min-h-0">
        <div className="shrink-0">
          <PulseToolbar />
        </div>
        <div className="flex-1 min-h-0 overflow-hidden">
          <TokenTable />
        </div>
      </main>
    </div>
  );
}
