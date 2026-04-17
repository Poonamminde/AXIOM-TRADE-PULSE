import { cn } from "@/lib/utils";

/**
 * Shimmer loading effect component
 */
export function Shimmer({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-backgroundSecondary",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="h-full w-full bg-backgroundSecondary" />
    </div>
  );
}

/**
 * Shimmer skeleton for token cards matching the TokenCard layout
 */
export function TokenCardShimmer() {
  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden",
        "bg-backgroundSecondary border-b border-[#22242d]"
      )}
    >
      {/* LEFT HOVER ACTIONS */}
      <div className="absolute left-[6px] top-[6px] z-50 flex flex-col gap-[4px]">
        <Shimmer className="h-[24px] w-[24px] rounded-[4px]" />
        <Shimmer className="h-[24px] w-[24px] rounded-[4px]" />
        <Shimmer className="h-[24px] w-[24px] rounded-[4px]" />
      </div>

      {/* QUICK BUY - Hidden in skeleton */}
      <div className="absolute right-[12px] bottom-[12px] z-20 opacity-0">
        <Shimmer className="h-[24px] w-[80px] rounded-full" />
      </div>

      {/* TOP RIGHT STATS */}
      <div className="absolute right-[16px] top-[16px] z-10 flex flex-col gap-[4px] text-right">
        {/* MC Stat */}
        <div className="flex gap-[4px] justify-end items-end">
          <Shimmer className="h-[12px] w-[18px] rounded" />
          <Shimmer className="h-[16px] w-[50px] rounded" />
        </div>
        {/* V Stat */}
        <div className="flex gap-[4px] justify-end items-end">
          <Shimmer className="h-[12px] w-[12px] rounded" />
          <Shimmer className="h-[16px] w-[40px] rounded" />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex gap-[12px] px-[12px] pt-[12px]">
        {/* TOKEN IMAGE */}
        <div className="relative w-[74px] h-[74px] shrink-0">
          <Shimmer className="w-full h-full rounded-[4px]" />
        </div>

        {/* TOKEN INFO */}
        <div className="flex flex-col flex-1 min-w-0 gap-[6px]">
          {/* SYMBOL AND NAME */}
          <div className="flex items-center gap-[6px] min-w-0">
            <Shimmer className="h-[16px] w-[64px] rounded" />
            <Shimmer className="h-[14px] w-[68px] rounded" />
          </div>

          {/* LINKS */}
          <div className="flex gap-[8px]">
            <Shimmer className="h-[16px] w-[16px] rounded" />
            <Shimmer className="h-[16px] w-[16px] rounded" />
            <Shimmer className="h-[16px] w-[16px] rounded" />
          </div>

          {/* BADGES */}
          <div className="flex flex-wrap gap-[4px] pt-[6px]">
            <Shimmer className="h-[24px] w-[60px] rounded-full" />
            <Shimmer className="h-[24px] w-[50px] rounded-full" />
            <Shimmer className="h-[24px] w-[50px] rounded-full" />
            <Shimmer className="h-[24px] w-[50px] rounded-full" />
          </div>
        </div>
      </div>

      {/* BOTTOM PADDING */}
      <div className="h-[12px]" />
    </div>
  );
}

/**
 * Shimmer skeleton for header matching the Header layout
 */
export function HeaderSkeleton() {
  return (
    <div className="flex justify-between align-center">
      {/* Category Label */}
      <Shimmer className="h-[16px] w-[100px] rounded" />

      {/* Input Container */}
      <div className="flex items-center gap-2">
        <div className="overflow-hidden whitespace-nowrap border border-[#22242d] flex flex-row h-[28px] pl-[4px] gap-[6px] justify-start items-center rounded-full">
          {/* Zap icon */}
          <Shimmer className="h-[14px] w-[14px] rounded" />
          {/* Input */}
          <Shimmer className="h-[12px] w-[32px] rounded" />
          {/* SOL icon */}
          <Shimmer className="h-[14px] w-[14px] rounded-full" />
          {/* Presets */}
          <div className="border-l border-[#22242d] flex h-full pr-[2px] pl-[2px] gap-[3px] justify-center items-center">
            <Shimmer className="h-[22px] w-[22px] rounded-[4px]" />
            <Shimmer className="h-[22px] w-[22px] rounded-[4px]" />
            <Shimmer className="h-[22px] w-[22px] rounded-[4px]" />
          </div>
        </div>
        {/* Filter Icon */}
        <Shimmer className="h-[16px] w-[16px] rounded ml-2" />
      </div>
    </div>
  );
}


