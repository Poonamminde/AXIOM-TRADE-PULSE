"use client";

import { memo } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSortConfig } from "@/store/slices/tokensSlice";
import type { SortField } from "@/types/token";

interface TableHeaderProps {
  field: SortField;
  label: string;
  sortable?: boolean;
  className?: string;
}

/**
 * Table header component with sorting functionality
 */
export const TableHeader = memo(function TableHeader({
  field,
  label,
  sortable = true,
  className,
}: TableHeaderProps) {
  const dispatch = useAppDispatch();
  const sortConfig = useAppSelector((state) => state.tokens.sortConfig);

  const isActive = sortConfig.field === field;
  const direction = isActive ? sortConfig.direction : null;

  const handleSort = () => {
    if (!sortable) return;

    if (isActive) {
      // Toggle direction
      dispatch(
        setSortConfig({
          field,
          direction: direction === "asc" ? "desc" : "asc",
        })
      );
    } else {
      // Set new field with default descending
      dispatch(
        setSortConfig({
          field,
          direction: "desc",
        })
      );
    }
  };

  return (
    <th
      className={cn(
        "px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground",
        sortable && "cursor-pointer select-none hover:bg-muted/50",
        className
      )}
      onClick={handleSort}
      role={sortable ? "button" : undefined}
      tabIndex={sortable ? 0 : undefined}
      onKeyDown={(e) => {
        if (sortable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleSort();
        }
      }}
    >
      <div className="flex items-center gap-2">
        <span>{label}</span>
        {sortable && (
          <span className="flex flex-col">
            {direction === "asc" ? (
              <ChevronUp className="h-3 w-3" />
            ) : direction === "desc" ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronsUpDown className="h-3 w-3 opacity-50" />
            )}
          </span>
        )}
      </div>
    </th>
  );
});


