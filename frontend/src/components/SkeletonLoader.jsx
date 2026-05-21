import React from 'react';

// Single Product Card Skeleton Loader
export const ProductCardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between h-[380px] animate-pulse">
      <div className="bg-slate-200 dark:bg-zinc-800 w-full aspect-square rounded-xl mb-4"></div>
      <div className="flex-1 space-y-3">
        <div className="flex justify-between">
          <div className="bg-slate-200 dark:bg-zinc-800 h-3 w-1/3 rounded"></div>
          <div className="bg-slate-200 dark:bg-zinc-800 h-3 w-8 rounded"></div>
        </div>
        <div className="bg-slate-250 dark:bg-zinc-750 h-4 w-3/4 rounded"></div>
        <div className="space-y-1.5 pt-1">
          <div className="bg-slate-200 dark:bg-zinc-850 h-2.5 w-full rounded"></div>
          <div className="bg-slate-200 dark:bg-zinc-850 h-2.5 w-5/6 rounded"></div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-6 pt-3 border-t border-slate-100 dark:border-zinc-850">
        <div className="bg-slate-200 dark:bg-zinc-800 h-5 w-16 rounded"></div>
        <div className="bg-slate-250 dark:bg-zinc-750 h-8 w-24 rounded-lg"></div>
      </div>
    </div>
  );
};

// Grid of Product Skeletons
export const ProductGridSkeleton = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
};

// Details Page Skeleton Loader
export const ProductDetailsSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 animate-pulse grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      {/* Left Image Box */}
      <div className="bg-slate-200 dark:bg-zinc-800 rounded-2xl aspect-[4/3] md:aspect-square"></div>
      
      {/* Right details */}
      <div className="space-y-6 pt-4">
        <div className="space-y-2">
          <div className="bg-slate-200 dark:bg-zinc-800 h-3 w-20 rounded"></div>
          <div className="bg-slate-250 dark:bg-zinc-750 h-8 w-3/4 rounded-md"></div>
          <div className="flex items-center gap-2 pt-2">
            <div className="bg-slate-200 dark:bg-zinc-800 h-4 w-28 rounded"></div>
            <div className="bg-slate-200 dark:bg-zinc-800 h-3 w-16 rounded"></div>
          </div>
        </div>
        <div className="bg-slate-250 dark:bg-zinc-750 h-6 w-32 rounded"></div>
        <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-zinc-800">
          <div className="bg-slate-200 dark:bg-zinc-850 h-3 w-full rounded"></div>
          <div className="bg-slate-200 dark:bg-zinc-850 h-3 w-full rounded"></div>
          <div className="bg-slate-200 dark:bg-zinc-850 h-3 w-4/5 rounded"></div>
        </div>
        <div className="flex gap-4 pt-6">
          <div className="bg-slate-200 dark:bg-zinc-800 h-12 w-28 rounded-xl"></div>
          <div className="bg-slate-250 dark:bg-zinc-750 h-12 flex-1 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
