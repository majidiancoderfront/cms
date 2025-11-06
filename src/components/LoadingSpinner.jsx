import React from 'react';

const LoadingSpinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'h-6 w-6',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 border-4 border-[#BB86FC]/20 rounded-full animate-pulse"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-[#BB86FC] rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-[#BB86FC]/10 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-transparent border-t-[#03DAC6] rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
      </div>
      <div className="flex space-x-2 space-x-reverse">
        <div className="h-2 w-2 bg-[#BB86FC] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="h-2 w-2 bg-[#BB86FC] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="h-2 w-2 bg-[#BB86FC] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
      <p className="text-sm text-[#E0E0E0] animate-pulse">در حال بارگذاری...</p>
    </div>
  );
};

export default LoadingSpinner;
