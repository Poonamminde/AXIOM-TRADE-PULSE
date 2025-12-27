import { useMemo } from "react";
import { useAppSelector } from "@/store/hooks";
import type { Token, SortField } from "@/types/token";

/**
 * Hook to get sorted and filtered tokens
 */
export function useSortedTokens() {
  const tokens = useAppSelector((state) => Object.values(state.tokens.tokens));
  const sortConfig = useAppSelector((state) => state.tokens.sortConfig);
  const filterCategory = useAppSelector((state) => state.tokens.filterCategory);

  const sortedTokens = useMemo(() => {
    let filtered = tokens;

    // Filter by category
    if (filterCategory !== "all") {
      filtered = tokens.filter((token) => token.category === filterCategory);
    }

    // Sort tokens
    const sorted = [...filtered].sort((a, b) => {
      let aValue: number | string = 0;
      let bValue: number | string = 0;

      switch (sortConfig.field) {
        case "price":
          aValue = a.price;
          bValue = b.price;
          break;
        case "priceChange24h":
          aValue = a.priceChange24h;
          bValue = b.priceChange24h;
          break;
        case "volume24h":
          aValue = a.volume24h;
          bValue = b.volume24h;
          break;
        case "marketCap":
          aValue = a.marketCap;
          bValue = b.marketCap;
          break;
        case "liquidity":
          aValue = a.liquidity;
          bValue = b.liquidity;
          break;
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortConfig.direction === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    return sorted;
  }, [tokens, sortConfig, filterCategory]);

  return sortedTokens;
}


