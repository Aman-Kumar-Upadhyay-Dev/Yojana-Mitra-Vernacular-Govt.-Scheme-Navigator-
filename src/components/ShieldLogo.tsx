import React from 'react';

interface ShieldLogoProps {
  className?: string;
  accentColor?: string;
  navyColor?: string;
}

export const ShieldLogo: React.FC<ShieldLogoProps> = ({
  className = 'w-8 h-8',
  accentColor = '#0866E9',
  navyColor = '#142444',
}) => {
  return (
    <svg
      viewBox="0 0 36 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 2.5L32 7.8V19.6C32 28.4 25.9 35.1 18 37.8C10.1 35.1 4 28.4 4 19.6V7.8L18 2.5Z"
        fill="#EAF3FF"
        stroke={navyColor}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Bridge & Pillar mark inside shield */}
      <path
        d="M10.5 23.5C12.2 18.8 14.9 16.5 18 16.5C21.1 16.5 23.8 18.8 25.5 23.5"
        stroke={accentColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M18 11V28.5M10.5 23.5H25.5"
        stroke={accentColor}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <circle cx="18" cy="11" r="2.2" fill={navyColor} />
    </svg>
  );
};
