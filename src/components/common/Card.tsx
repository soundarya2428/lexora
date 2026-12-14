import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_MAP = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6 sm:p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  elevated = false,
  padding = 'md',
}) => {
  return (
    <div
      className={`${elevated ? 'bg-elevated' : 'bg-card'} border border-theme rounded-2xl shadow-card transition-colors ${PADDING_MAP[padding]} ${className}`}
    >
      {children}
    </div>
  );
};
