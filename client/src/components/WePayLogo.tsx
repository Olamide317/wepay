import React from 'react';

interface WePayLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const WePayLogo: React.FC<WePayLogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-9 w-9' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <img
        src="/wepay-logo.svg"
        alt=""
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      />
      <span className={`font-display font-bold tracking-tight ${textSize} ${textColor}`}>
        WePay
      </span>
    </span>
  );
};
