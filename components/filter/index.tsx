"use client";

import { X, RotateCcw } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import Protocals from "./protocals";
import QuoteTokens from "./quote-tokens";
import ActionFooter from "./action-footer";
import { useFilter } from "./filter-context";
import type { TokenCategory } from "@/types/token";
import { useAppSelector } from "@/store/hooks";
import Tabs from "./tabs";

const tabs: Array<{ label: string; key: TokenCategory }> = [
  { label: "New Pairs", key: "new-pairs" },
  { label: "Final Stretch", key: "final-stretch" },
  { label: "Migrated", key: "migrated" },
];

export default function FilterPanel() {
  const { isOpen, closeFilter, activeCategory, pendingFilters, updatePendingFilters, resetPendingFilters } = useFilter();
  const [activeTab, setActiveTab] = useState<TokenCategory>(activeCategory);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(activeCategory);
    }
  }, [isOpen, activeCategory]);
  const tokens = useAppSelector((state) => Object.values(state.tokens.tokens));

  const categoryCounts = useMemo(() => {
    const counts: Record<TokenCategory, number> = {
      "new-pairs": 0,
      "final-stretch": 0,
      migrated: 0,
    };
    tokens.forEach((token) => {
      counts[token.category]++;
    });
    return counts;
  }, [tokens]);

  const activeFilters = pendingFilters[activeTab];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50"
      onClick={closeFilter}
    >
      <div
        className="flex flex-col w-[450px] h-[586px] border border-[#22242d] rounded-sm shadow-lg bg-backgroundTertiary"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 h-[44px] border-b border-[#22242d]">
          <span className="text-sm font-medium text-textPrimary">Filters</span>
          <button
            onClick={closeFilter}
            className="p-1 rounded hover:bg-secondaryStroke/30"
          >
            <X size={16} className="text-textSecondary hover:text-textPrimary" />
          </button>
        </div>

        <div className="flex items-center justify-between px-2 h-[36px] border-b border-[#22242d]">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 h-[28px] flex items-center gap-1 text-sm font-medium
                  ${activeTab === tab.key
                    ? "text-white border-b-2 border-textPrimary"
                    : "text-gray-300 hover:bg-primaryStroke/30"
                  }`}
              >
                {tab.label}
                <span className="bg-[#526FFF] text-black text-[11px] font-bold px-1.5 rounded-full">
                  {categoryCounts[tab.key]}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={() => resetPendingFilters(activeTab)}
            className="p-1 pb-0 rounded hover:bg-primaryStroke/40"
          >
            <RotateCcw size={14} className="text-textSecondary" />
          </button>
        </div>

        <div className="p-4 grid grid-cols-2 gap-4 border-b border-[#22242d]">
          <Input
            label="Search Keywords"
            placeholder="keyword1, keyword2..."
            value={activeFilters.searchKeywords}
            onChange={(value) =>
              updatePendingFilters(activeTab, { searchKeywords: value })
            }
          />
          <Input
            label="Exclude Keywords"
            placeholder="keyword1, keyword2..."
            value={activeFilters.excludeKeywords}
            onChange={(value) =>
              updatePendingFilters(activeTab, { excludeKeywords: value })
            }
          />
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3
        [&::-webkit-scrollbar]:hidden
        [-ms-overflow-style:none]
        [scrollbar-width:none]"
        >
          <Tabs activeCategory={activeTab} />
          <div className="mb-4">
            <Protocals
              selectedProtocols={activeFilters.selectedProtocols}
              onProtocolToggle={(protocol) => {
                const newProtocols = activeFilters.selectedProtocols.includes(protocol)
                  ? activeFilters.selectedProtocols.filter((p) => p !== protocol)
                  : [...activeFilters.selectedProtocols, protocol];
                updatePendingFilters(activeTab, { selectedProtocols: newProtocols });
              }}
              onSelectAll={() => {
                const allProtocols = [
                  "Pump",
                  "Mayhem",
                  "Bonk",
                  "Bags",
                  "Moonshot",
                  "Heaven",
                  "Daos.fun",
                  "Candle",
                  "Sugar",
                  "Believe",
                  "Jupiter Studio",
                  "Moonit",
                  "Boop",
                  "LaunchLab",
                  "Dynamic BC",
                ];
                updatePendingFilters(activeTab, { selectedProtocols: allProtocols });
              }}
              onUnselectAll={() => {
                updatePendingFilters(activeTab, { selectedProtocols: [] });
              }}
            />
          </div>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-textSecondary">Quote Tokens</span>
              <button
                onClick={() => {
                  const allTokens = ["sol", "usdc", "usd1"];
                  updatePendingFilters(activeTab, { selectedQuoteTokens: allTokens });
                }}
                className="text-xs font-medium px-2 py-1 rounded-full bg-secondaryStroke/40 hover:bg-secondaryStroke/70"
              >
                Select All
              </button>
            </div>

            <div>
              <QuoteTokens
                selectedTokens={activeFilters.selectedQuoteTokens}
                onTokenToggle={(token) => {
                  const newTokens = activeFilters.selectedQuoteTokens.includes(token)
                    ? activeFilters.selectedQuoteTokens.filter((t) => t !== token)
                    : [...activeFilters.selectedQuoteTokens, token];
                  updatePendingFilters(activeTab, { selectedQuoteTokens: newTokens });
                }}
              />
            </div>
          </div>
        </div>

        <ActionFooter />
      </div>
    </div>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-textSecondary">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-[32px] px-2 rounded-sm border border-[#22242d] bg-transparent
        text-xs text-textPrimary placeholder:text-textTertiary
        hover:bg-secondaryStroke/10 focus:outline-none focus:border-textPrimary/20"
      />
    </div>
  );
}
