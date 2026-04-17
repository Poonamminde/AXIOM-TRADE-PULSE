"use client";

import { useFilter } from "./filter-context";

type ActionButton = {
  label: string;
  variant?: "secondary" | "primary";
};

const leftActions: ActionButton[] = [
  { label: "Import" },
  { label: "Export" },
  { label: "Share" },
];

export default function ActionFooter() {
  const { applyFilters } = useFilter();

  return (
    <div className="border-t border-[#22242d] hidden sm:flex w-full h-[68px] justify-between items-center p-[16px] pb-[20px] z-50">
      {/* Left actions */}
      <div className="flex flex-row justify-start items-center gap-[16px]">
        {leftActions.map((action) => (
          <button
            key={action.label}
            type="button"
            className="
              bg-gray-700
              flex flex-row h-[32px] px-[12px]
              justify-center items-center
              rounded-full
              cursor-pointer
              hover:bg-gray-500
            "
          >
            <span className="text-textPrimary text-[14px] leading-[16px] font-bold">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {/* Right action */}
      <div className="flex flex-row justify-end items-center">
        <button
          type="button"
          onClick={applyFilters}
          className="
            bg-[#526FFF]
            flex flex-row h-[32px] px-[12px]
            justify-center items-center
            rounded-full
            cursor-pointer
            hover:bg-primaryBlue/80
            hover:brightness-110
            transition-all duration-[150ms]
          "
        >
          <span className="text-[14px] font-bold text-background">
            Apply All
          </span>
        </button>
      </div>
    </div>
  );
}
