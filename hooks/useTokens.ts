import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTokens, setLoading, setError, updateTokenPrice } from "@/store/slices/tokensSlice";
import { generateMockTokens } from "@/lib/mockData";
import { websocketMock } from "@/lib/websocketMock";
import type { Token, PriceUpdate } from "@/types/token";

/**
 * Fetch tokens data
 */
async function fetchTokens(): Promise<Token[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // In production, this would be an actual API call
  // const response = await fetch('/api/tokens');
  // return response.json();
  
  return generateMockTokens();
}

/**
 * Hook to fetch and manage tokens
 */
export function useTokens() {
  const dispatch = useAppDispatch();
  const tokens = useAppSelector((state) => state.tokens.tokens);
  const isLoading = useAppSelector((state) => state.tokens.isLoading);
  const error = useAppSelector((state) => state.tokens.error);

  const query = useQuery({
    queryKey: ["tokens"],
    queryFn: fetchTokens,
    refetchInterval: 60000, // Refetch every minute
  });

  // Sync React Query state with Redux
  useEffect(() => {
    if (query.data) {
      dispatch(setTokens(query.data));
      
      // Track tokens for WebSocket updates
      websocketMock.trackTokens(query.data.map((token) => token.id));
    }
    if (query.isLoading) {
      dispatch(setLoading(true));
    }
    if (query.error) {
      dispatch(setError(query.error.message || "Failed to fetch tokens"));
    }
  }, [query.data, query.isLoading, query.error, dispatch]);

  // Subscribe to WebSocket price updates
  useEffect(() => {
    const unsubscribe = websocketMock.subscribe((update: PriceUpdate) => {
      dispatch(updateTokenPrice(update));
    });

    return () => {
      unsubscribe();
    };
  }, [dispatch]);

  return {
    tokens: Object.values(tokens),
    isLoading: isLoading || query.isLoading,
    error: error || query.error?.message || null,
    refetch: query.refetch,
  };
}


