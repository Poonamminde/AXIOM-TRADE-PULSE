"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setFilterCategory } from "@/store/slices/tokensSlice";
import type { TokenCategory } from "@/types/token";

const categories: Array<{ value: TokenCategory | "new-pairs"; label: string }> = [
  { value: "new-pairs", label: "New Pairs" },
  { value: "final-stretch", label: "Final Stretch" },
  { value: "migrated", label: "Migrated" },
];

/**
 * Category filter tabs component
 */
export const CategoryTabs = memo(function CategoryTabs() {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector(
    (state) => state.tokens.filterCategory
  );

  return (
    <div className="flex gap-1 border-b border-[#22242d] bg-muted/20 px-4">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => dispatch(setFilterCategory(category.value))}
          className={cn(
            "relative px-4 py-3 text-sm font-medium transition-all duration-200 hover:text-foreground",
            activeCategory === category.value
              ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
              : "text-muted-foreground hover:bg-muted/50"
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
});

