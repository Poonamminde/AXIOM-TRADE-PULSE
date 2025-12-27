"use client";

import { memo, useEffect, useState } from "react";
import { cn, formatCurrency } from "@/lib/utils";

interface PriceCellProps {
  price: number;
  priceChange24h: number;
  className?: string;
}

export const PriceCell = memo(function PriceCell({
  price,
  priceChange24h,
  className,
}: PriceCellProps) {
  const [updateClass, setUpdateClass] = useState<string>("");
  const [prevPrice, setPrevPrice] = useState(price);

  useEffect(() => {
    if (price !== prevPrice) {
      const isPositive = price > prevPrice;
      setUpdateClass(isPositive ? "positive" : "negative");

      const timer = setTimeout(() => {
        setUpdateClass("");
      }, 300);

      setPrevPrice(price);

      return () => clearTimeout(timer);
    }
  }, [price, prevPrice]);

  const isPositive = priceChange24h >= 0;

  return (
    <div
      className={cn(
        "price-update rounded px-2 py-1 transition-all duration-300",
        updateClass === "positive" && "bg-green-500/10",
        updateClass === "negative" && "bg-red-500/10",
        className
      )}
    >
      <div className="font-semibold tabular-nums">{formatCurrency(price, 6)}</div>
      <div
        className={cn(
          "text-xs font-medium tabular-nums",
          isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
        )}
      >
        {isPositive ? "+" : ""}
        {priceChange24h.toFixed(2)}%
      </div>
    </div>
  );
});

