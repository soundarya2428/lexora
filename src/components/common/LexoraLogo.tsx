import React from 'react';

interface LexoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  collapsed?: boolean;
}

export const LexoraLogo: React.FC<LexoraLogoProps> = ({
  size = 'md',
  showTagline = false,
  collapsed = false,
}) => {
  const iconBox =
    size === 'sm'
      ? 'w-8 h-8 rounded-xl'
      : size === 'lg'
        ? 'w-12 h-12 rounded-2xl'
        : 'w-10 h-10 rounded-xl';

  const titleSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-xl';

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${iconBox} bg-[#58CC02] flex items-center justify-center shadow-sm shrink-0 relative overflow-hidden`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 text-white"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 7.5C8 6.67157 8.67157 6 9.5 6H12.5C13.3284 6 14 6.67157 14 7.5V20.5H22.5C23.3284 20.5 24 21.1716 24 22V24.5C24 25.3284 23.3284 26 22.5 26H9.5C8.67157 26 8 25.3284 8 24.5V7.5Z"
            fill="currentColor"
          />
          <circle cx="21.5" cy="11.5" r="4" fill="#D7F5B5" />
        </svg>
      </div>
      {!collapsed && (
        <div className="min-w-0">
          <div className={`${titleSize} font-display font-extrabold tracking-tight text-main leading-none`}>
            LEXORA
          </div>
          {showTagline && (
            <p className="text-xs text-muted font-medium mt-1 truncate">
              Discover Words. Unlock Worlds.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
