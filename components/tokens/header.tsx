"use client";
import { useState } from "react";
import { Zap, SlidersHorizontal } from "lucide-react";
import { useFilter } from "@/components/filter/filter-context";
import type { TokenCategory } from "@/types/token";
import { PresetTooltip } from "@/components/ui/preset-tooltip";

const PRESETS = ["P1", "P2", "P3"] as const;

interface HeaderProps {
  category: TokenCategory;
}

const categoryLabels: Record<TokenCategory, string> = {
  "new-pairs": "New Pairs",
  "final-stretch": "Final Stretch",
  migrated: "Migrated",
};

export default function NewPairsHeader({ category }: HeaderProps) {
  const [value, setValue] = useState("0");
  const [activePreset, setActivePreset] = useState<"P1" | "P2" | "P3">("P1");
  const { openFilter } = useFilter();

  return (
    <div className="flex justify-between align-center">
      <span className="text-textPrimary text-[16px] font-medium flex-1">
        {categoryLabels[category]}
      </span>

      <div className="overflow-hidden whitespace-nowrap border border-border flex flex-row h-[28px] pl-[4px] gap-[6px] justify-start items-center rounded-full hover:bg-primaryStroke/35 transition-colors duration-125 cursor-pointer">
        <span className="flex items-center text-textTertiary">
          <Zap size={14} strokeWidth={2} />
        </span>

        <div className="flex flex-1 sm:max-w-[32px] min-w-0">
          <input
            type="text"
            value={value}
            placeholder="0.0"
            onChange={(e) => setValue(e.target.value)}
            className="text-[12px] w-full text-textPrimary placeholder:text-textTertiary font-medium outline-none bg-transparent text-left"
          />
        </div>

        <img
          src="https://assets.coingecko.com/coins/images/4128/large/solana.png"
          alt="SOL"
          width={14}
          height={14}
          className="shrink-0"
        />

        <div className="border-l border-border flex h-full pr-[2px] pl-[2px] gap-[3px] justify-center items-center">
          {PRESETS.map((preset, index) => {
            const isActive = preset === activePreset;

            return (
              <PresetTooltip key={preset}>
                <button
                  type="button"
                  onClick={() => setActivePreset(preset)}
                  className={`group w-[22px] h-[22px] flex justify-center items-center transition-colors duration-125
                  ${
                    index === PRESETS.length - 1
                      ? "rounded-r-full rounded-l-[4px]"
                      : "rounded-[4px]"
                  }
                  ${
                    isActive
                      ? "hover:bg-[#526FFF]/10"
                      : "hover:bg-primaryStroke/60"
                  }
                `}
                >
                  <span
                    className={`text-[12px] font-medium transition-colors duration-125
                    ${
                      isActive
                        ? "text-[#526FFF] hover:text-primaryBlueHover"
                        : "text-textSecondary"
                    }
                  `}
                  >
                    {preset}
                  </span>
                </button>
              </PresetTooltip>
            );
          })}
        </div>
      </div>
      <button
        onClick={() => openFilter(category)}
        className="my-auto ml-2 p-1 rounded hover:bg-primaryStroke/30 transition-colors"
      >
        <SlidersHorizontal
          size={16}
          className="text-textSecondary hover:text-textPrimary"
        />
      </button>
    </div>
  );
}
