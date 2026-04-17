"use client";

import { memo } from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { CategoryTabs } from "./category-tabs";
import { TokenGrid } from "./token-grid";
import FilterPanel from "../filter";
import { FilterProvider } from "../filter/filter-context";

/**
 * Main token discovery component with card grid layout
 */
export const TokenTable = memo(function TokenTable() {
  return (
    <ErrorBoundary>
      <FilterProvider>
        <div className="w-full h-full flex flex-col overflow-hidden rounded-md border border-[#22242d] bg-card shadow-sm bg-backgroundSecondary">
          {/* Category Tabs - Only visible on small/medium screens */}
          <div className="block lg:hidden shrink-0">
            <CategoryTabs />
          </div>
          <FilterPanel />

          {/* Card Grid - 3 columns on large screens, filtered on small screens */}
          <div className="flex-1 min-h-0 overflow-hidden pt-1 bg-[#101114]">
            <TokenGrid />
          </div>
        </div>
      </FilterProvider>
    </ErrorBoundary>
  );
});

