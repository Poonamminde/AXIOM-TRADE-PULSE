import { TokenCardShimmer, HeaderSkeleton } from "@/components/ui/shimmer";

/**
 * Skeleton loader for token cards - uses the new TokenCardShimmer
 */
export function CardSkeleton() {
  return <TokenCardShimmer />;
}

/**
 * Skeleton loader for header - matches the Header component
 */
export function HeaderSkeletonLoader() {
  return <HeaderSkeleton />;
}

/**
 * Grid skeleton for multiple cards
 */
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}


