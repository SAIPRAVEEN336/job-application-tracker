
import React from 'react';

const LoadingSpinner: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-t-primary border-neutral-200 rounded-full animate-spin"></div>
      <p className="text-neutral-600">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
