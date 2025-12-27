"use client";

import { useState } from "react";
import { useFilter } from "./filter-context";
import type { TokenCategory } from "@/types/token";

type Tab = {
  key: string;
  label: string;
  count?: number;
};

interface SectionTabsProps {
  activeCategory?: TokenCategory;
}

const TABS: Tab[] = [
  { key: "protocols", label: "Protocols" },
  { key: "audit", label: "Audit" },
  { key: "metrics", label: "$ Metrics" },
  { key: "socials", label: "Socials" },
];

export default function SectionTabs({ activeCategory = "new-pairs" }: SectionTabsProps) {
  const [active, setActive] = useState("protocols");
  const { pendingFilters } = useFilter();
  
  const selectedProtocolsCount = pendingFilters[activeCategory]?.selectedProtocols?.length || 0;

  return (
    <div className="flex flex-row flex-1 pb-8 pt-4 min-h-[36px] max-h-[36px] justify-start items-center">
      <div className="flex flex-row flex-1 gap-[12px] justify-start items-center">
        {TABS.map((tab) => {
          const isActive = active === tab.key;
          const displayCount = tab.key === "protocols" ? selectedProtocolsCount : tab.count;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={`
                flex flex-row px-[12px] gap-[4px]
                justify-start items-center
                rounded-full h-[28px]
                transition-colors ease-in-out duration-150
                ${
                  isActive
                    ? "bg-[#22242D]"
                    : "hover:bg-gray-900/40"
                }
              `}
            >
              <span
                className={`
                  text-[14px] font-medium whitespace-nowrap
                  ${
                    isActive
                      ? "text-[#FCFCFC]"
                      : "text-[#777A8C]"
                  }
                `}
              >
                {tab.label}
              </span>

              {typeof displayCount === "number" && displayCount > 0 && (
                <div className="min-w-[16px] h-[16px] px-[4px] bg-[#526FFF] text-black rounded-full flex justify-center items-center">
                  <span className="text-[11px] text-background font-bold">
                    {displayCount}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
