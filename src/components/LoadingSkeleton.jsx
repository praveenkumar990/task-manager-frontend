import React from 'react';

const LoadingSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="glass-card p-6 animate-pulse border-t-4 border-t-slate-200 dark:border-t-slate-800">
          <div>
            {/* Status Badges */}
            <div className="flex items-center justify-between mb-4">
              <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="h-5 w-16 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>
            {/* Title */}
            <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-3"></div>
            {/* Description lines */}
            <div className="space-y-2 mb-6">
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6"></div>
            </div>
          </div>
          {/* Footer */}
          <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 flex justify-between items-center">
            <div className="space-y-2">
              <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-8 w-20 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
              <div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
