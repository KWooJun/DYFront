"use client";

import { useHeight } from "@/hooks/useHeight";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  const { height } = useHeight(210);
  return (
    <div
      className={`animate-pulse rounded w-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 ${className}`}
      style={{ height: height > 0 ? `${height}px` : '100%' }}
      aria-hidden="true"
    ></div>
  );
}
