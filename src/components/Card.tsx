import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ title, children, className = '' }: CardProps) => {
  return (
    <div className={`rounded-lg border border-gray-800 bg-gray-900/50 p-6 shadow-sm ${className}`}>
      {title && (
        <h3 className="mb-4 text-lg font-semibold text-white tracking-tight">
          {title}
        </h3>
      )}
      <div className="text-gray-400">
        {children}
      </div>
    </div>
  );
};
