import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-[#1E1E1E] border border-[#444444] rounded-lg p-6 animate-pulse">
      <div className="space-y-4">
        <div className="h-6 bg-[#444444]/50 rounded w-3/4"></div>
        <div className="h-4 bg-[#444444]/30 rounded w-1/2"></div>
        <div className="flex gap-2">
          <div className="h-6 bg-[#444444]/50 rounded-full w-20"></div>
          <div className="h-6 bg-[#444444]/50 rounded-full w-24"></div>
        </div>
        <div className="flex gap-1 flex-wrap">
          <div className="h-5 bg-[#444444]/30 rounded-full w-16"></div>
          <div className="h-5 bg-[#444444]/30 rounded-full w-20"></div>
        </div>
        <div className="h-10 bg-[#444444]/30 rounded w-full"></div>
      </div>
    </div>
  );
};

const LoadingSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default LoadingSkeleton;

