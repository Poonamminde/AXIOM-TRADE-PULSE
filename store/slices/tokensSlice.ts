import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Token, PriceUpdate, SortConfig, TokenCategory } from "@/types/token";

interface TokensState {
  tokens: Record<string, Token>;
  sortConfig: SortConfig;
  filterCategory: TokenCategory | "all";
  selectedTokenId: string | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: TokensState = {
  tokens: {},
  sortConfig: {
    field: "volume24h",
    direction: "desc",
  },
  filterCategory: "all",
  selectedTokenId: null,
  isLoading: false,
  error: null,
};

const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      const tokensMap: Record<string, Token> = {};
      action.payload.forEach((token) => {
        tokensMap[token.id] = token;
      });
      state.tokens = tokensMap;
      state.isLoading = false;
      state.error = null;
    },
    updateTokenPrice: (state, action: PayloadAction<PriceUpdate>) => {
      const { tokenId, price, priceChange24h, volume24h, timestamp } =
        action.payload;
      if (state.tokens[tokenId]) {
        state.tokens[tokenId] = {
          ...state.tokens[tokenId],
          price,
          priceChange24h,
          volume24h,
          lastUpdated: timestamp,
        };
      }
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    setFilterCategory: (state, action: PayloadAction<TokenCategory | "all">) => {
      state.filterCategory = action.payload;
    },
    setSelectedToken: (state, action: PayloadAction<string | null>) => {
      state.selectedTokenId = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setTokens,
  updateTokenPrice,
  setSortConfig,
  setFilterCategory,
  setSelectedToken,
  setLoading,
  setError,
} = tokensSlice.actions;

export default tokensSlice.reducer;


