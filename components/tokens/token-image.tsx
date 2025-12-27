"use client";

import { memo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface TokenImageProps {
  src?: string;
  symbol: string;
  name: string;
  size?: number;
  className?: string;
}

/**
 * Token image component with fallback to initial
 */
export const TokenImage = memo(function TokenImage({
  src,
  symbol,
  name,
  size = 32,
  className,
}: TokenImageProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(!!src);

  // Fallback to initial if no src or image failed to load
  if (!src || imageError) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary",
          className
        )}
        style={{ width: size, height: size }}
        aria-label={`${name} logo`}
      >
        {symbol[0]?.toUpperCase() || name[0]?.toUpperCase() || "?"}
      </div>
    );
  }

  return (
    <div
      className={cn("relative overflow-hidden rounded-full", className)}
      style={{ width: size, height: size }}
    >
      {isLoading && (
        <div
          className="absolute inset-0 animate-pulse bg-muted rounded-full"
          style={{ width: size, height: size }}
        />
      )}
      <Image
        src={src}
        alt={`${name} logo`}
        width={size}
        height={size}
        className={cn(
          "rounded-full object-cover transition-opacity duration-200",
          isLoading ? "opacity-0" : "opacity-100"
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
        unoptimized
      />
    </div>
  );
});

