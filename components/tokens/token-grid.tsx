"use client";

import { memo, useMemo, useCallback } from "react";
import { ErrorBoundary } from "@/components/error-boundary";
import { CardSkeleton, HeaderSkeletonLoader } from "@/components/loading/card-skeleton";
import { TokenCard } from "./token-card";
import { useTokens } from "@/hooks/useTokens";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSelectedToken } from "@/store/slices/tokensSlice";
import type { Token, TokenCategory } from "@/types/token";
import Header from "./header";
import { useFilter } from "@/components/filter/filter-context";

export const TokenGrid = memo(function TokenGrid() {
  const { isLoading, error } = useTokens();
  const tokens = useAppSelector((state) => Object.values(state.tokens.tokens));
  const dispatch = useAppDispatch();

  const handleCardClick = useCallback(
    (token: Token) => {
      dispatch(setSelectedToken(token.id));
    },
    [dispatch]
  );

  const { appliedFilters } = useFilter();

  const protocolVariations: Record<string, string[]> = {
    "Pump": ["pump", "pump.fun"],
    "Mayhem": ["mayhem"],
    "Bonk": ["bonk"],
    "Bags": ["bags"],
    "Moonshot": ["moonshot", "moonshot app"],
    "Heaven": ["heaven"],
    "Daos.fun": ["daos", "daos.fun", "daosfun"],
    "Candle": ["candle"],
    "Sugar": ["sugar"],
    "Believe": ["believe", "launchacoin", "launch a coin"],
    "Jupiter Studio": ["jupiter", "jupiter studio", "jupiterstudio"],
    "Moonit": ["moonit", "moonshot"],
    "Boop": ["boop"],
    "LaunchLab": ["launchlab", "launch lab"],
    "Dynamic BC": ["dynamic", "dynamic bc", "virtualcurve", "virtual curve"],
  };

  const filterTokens = useCallback(
    (tokenList: Token[], category: TokenCategory): Token[] => {
      const categoryFilters = appliedFilters[category];
      let filtered = [...tokenList];

      if (categoryFilters.selectedProtocols.length > 0) {
        filtered = filtered.filter((token) => {
          if (token.protocol) {
            const tokenProtocol = token.protocol.trim();
            if (categoryFilters.selectedProtocols.includes(tokenProtocol)) {
              return true;
            }
          }
          
          const tokenText = `${token.name} ${token.symbol}`.toLowerCase();
          
          return categoryFilters.selectedProtocols.some((protocol) => {
            const protocolLower = protocol.toLowerCase().trim();
            
            if (!protocolLower) return false;
            
            if (tokenText.includes(protocolLower)) {
              return true;
            }
            
            const variations = protocolVariations[protocol] || [protocolLower];
            return variations.some((variation) => {
              const variationLower = variation.toLowerCase().trim();
              if (!variationLower) return false;
              return tokenText.includes(variationLower);
            });
          });
        });
      }

      if (categoryFilters.searchKeywords.trim()) {
        const keywords = categoryFilters.searchKeywords
          .split(",")
          .map((k) => k.trim().toLowerCase())
          .filter((k) => k.length > 0);
        if (keywords.length > 0) {
          filtered = filtered.filter((token) => {
            const tokenText = `${token.name} ${token.symbol}`.toLowerCase();
            return keywords.some((keyword) => tokenText.includes(keyword));
          });
        }
      }

      if (categoryFilters.excludeKeywords.trim()) {
        const excludeKeywords = categoryFilters.excludeKeywords
          .split(",")
          .map((k) => k.trim().toLowerCase())
          .filter((k) => k.length > 0);
        if (excludeKeywords.length > 0) {
          filtered = filtered.filter((token) => {
            const tokenText = `${token.name} ${token.symbol}`.toLowerCase();
            return !excludeKeywords.some((keyword) =>
              tokenText.includes(keyword)
            );
          });
        }
      }

      if (categoryFilters.selectedQuoteTokens.length > 0) {
      }

      return filtered;
    },
    [appliedFilters]
  );

  const tokensByCategory = useMemo(() => {
    const grouped: Record<TokenCategory, Token[]> = {
      "new-pairs": [],
      "final-stretch": [],
      migrated: [],
    };

    tokens.forEach((token) => {
      grouped[token.category].push(token);
    });

    const filtered: Record<TokenCategory, Token[]> = {
      "new-pairs": filterTokens(grouped["new-pairs"], "new-pairs"),
      "final-stretch": filterTokens(grouped["final-stretch"], "final-stretch"),
      migrated: filterTokens(grouped.migrated, "migrated"),
    };

    return filtered;
  }, [tokens, filterTokens]);

  const activeCategory = useAppSelector(
    (state) => state.tokens.filterCategory
  );

  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-lg border border-destructive/50 bg-destructive/10 p-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-destructive">
            Error loading tokens
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  const categories: Array<{ key: TokenCategory; label: string; badgeColor: string }> = [
    { 
      key: "new-pairs", 
      label: "New Pairs",
      badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
    },
    { 
      key: "final-stretch", 
      label: "Final Stretch",
      badgeColor: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
    },
    { 
      key: "migrated", 
      label: "Migrated",
      badgeColor: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
    },
  ];

  return (
    <ErrorBoundary>
      <div className="w-full h-full flex flex-col overflow-hidden">
        <div className="lg:hidden flex-1 min-h-0 overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col gap-4 p-4">
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </div>
          ) : (
            <div className="h-full overflow-y-auto p-4 space-y-4">
              {categories.map((category) => {
                const categoryTokens = tokensByCategory[category.key];
                return categoryTokens.map((token) => (
                  <TokenCard
                    key={token.id}
                    token={token}
                    onClick={() => handleCardClick(token)}
                  />
                ));
              })}
            </div>
          )}
        </div>

        <div className="hidden lg:block h-full ">
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
              {categories.map((category) => (
                <div key={category.key} className="h-full flex flex-col min-h-0">
                  <div className="border border-l-0 border-t-0 border-r-1 border-b-1 border-border px-[12px] py-[8px]">
                    <HeaderSkeletonLoader />
                  </div>

                  <div className="flex-1 min-h-0 overflow-y-auto space-y-4 p-[12px] border border-border">
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                    <CardSkeleton />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
              {categories.map((category) => (
                <div key={category.key} className="h-full flex flex-col min-h-0 ">
                  <div className="border border-l-0 border-t-0 border-r-1 border-b-1 border-border px-[12px] py-[8px]">
                    <Header category={category.key}/>
                  </div>

                  <div className="flex-1 min-h-0 overflow-y-auto border border-border">
                    { tokensByCategory[category.key].map((token) => (
                        <TokenCard
                          key={token.id}
                          token={token}
                          onClick={() => handleCardClick(token)}
                        />
                      ))
                    }
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ErrorBoundary>
  );
});
