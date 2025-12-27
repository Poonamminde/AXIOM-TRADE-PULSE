"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import type { TokenCategory } from "@/types/token";

export interface CategoryFilters {
  selectedProtocols: string[];
  searchKeywords: string;
  excludeKeywords: string;
  selectedQuoteTokens: string[];
}

interface FilterContextType {
  isOpen: boolean;
  activeCategory: TokenCategory;
  openFilter: (category?: TokenCategory) => void;
  closeFilter: () => void;
  pendingFilters: Record<TokenCategory | "all", CategoryFilters>;
  appliedFilters: Record<TokenCategory | "all", CategoryFilters>;
  updatePendingFilters: (category: TokenCategory | "all", filters: Partial<CategoryFilters>) => void;
  applyFilters: () => void;
  resetPendingFilters: (category: TokenCategory | "all") => void;
  resetAllPendingFilters: () => void;
}

const defaultFilters: CategoryFilters = {
  selectedProtocols: [],
  searchKeywords: "",
  excludeKeywords: "",
  selectedQuoteTokens: [],
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<TokenCategory>("new-pairs");
  const [pendingFilters, setPendingFilters] = useState<Record<TokenCategory | "all", CategoryFilters>>({
    "new-pairs": { ...defaultFilters },
    "final-stretch": { ...defaultFilters },
    migrated: { ...defaultFilters },
    all: { ...defaultFilters },
  });
  const [appliedFilters, setAppliedFilters] = useState<Record<TokenCategory | "all", CategoryFilters>>({
    "new-pairs": { ...defaultFilters },
    "final-stretch": { ...defaultFilters },
    migrated: { ...defaultFilters },
    all: { ...defaultFilters },
  });

  const openFilter = (category?: TokenCategory) => {
    if (category) {
      setActiveCategory(category);
    }
    setIsOpen(true);
    setPendingFilters({ ...appliedFilters });
  };

  const closeFilter = () => setIsOpen(false);

  const updatePendingFilters = useCallback(
    (category: TokenCategory | "all", newFilters: Partial<CategoryFilters>) => {
      setPendingFilters((prev) => ({
        ...prev,
        [category]: {
          ...prev[category],
          ...newFilters,
        },
      }));
    },
    []
  );

  const applyFilters = useCallback(() => {
    setAppliedFilters({ ...pendingFilters });
    closeFilter();
  }, [pendingFilters]);

  const resetPendingFilters = useCallback((category: TokenCategory | "all") => {
    setPendingFilters((prev) => ({
      ...prev,
      [category]: { ...defaultFilters },
    }));
  }, []);

  const resetAllPendingFilters = useCallback(() => {
    setPendingFilters({
      "new-pairs": { ...defaultFilters },
      "final-stretch": { ...defaultFilters },
      migrated: { ...defaultFilters },
      all: { ...defaultFilters },
    });
  }, []);

  return (
    <FilterContext.Provider
      value={{
        isOpen,
        activeCategory,
        openFilter,
        closeFilter,
        pendingFilters,
        appliedFilters,
        updatePendingFilters,
        applyFilters,
        resetPendingFilters,
        resetAllPendingFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error("useFilter must be used within a FilterProvider");
  }
  return context;
}

