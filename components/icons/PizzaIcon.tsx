
import React from 'react';

interface IconProps {
    className?: string;
}

export const PizzaIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.966 3.468a1.125 1.125 0 011.06 0l8.25 4.875a1.125 1.125 0 010 1.936l-8.25 4.875a1.125 1.125 0 01-1.06 0l-8.25-4.875a1.125 1.125 0 010-1.936l8.25-4.875zM12 18.375a1.125 1.125 0 01.53.14l8.25 4.875a1.125 1.125 0 010 1.936l-8.25 4.875a1.125 1.125 0 01-1.06 0l-8.25-4.875a1.125 1.125 0 010-1.936l8.25-4.875a1.125 1.125 0 01.53-.14zM12 11.25a1.125 1.125 0 01.53.14l8.25 4.875a1.125 1.125 0 010 1.936l-8.25 4.875a1.125 1.125 0 01-1.06 0l-8.25-4.875a1.125 1.125 0 010-1.936l8.25-4.875A1.125 1.125 0 0112 11.25z"
      clipRule="evenodd"
    />
     <path d="M11.64 3.453a1.125 1.125 0 011.06 0l8.69 5.129a1.125 1.125 0 010 1.938l-8.69 5.128a1.125 1.125 0 01-1.06 0l-8.69-5.128a1.125 1.125 0 010-1.938l8.69-5.129zM12 1.875a2.625 2.625 0 00-1.4.42l-8.69 5.128a2.625 2.625 0 000 4.522l8.69 5.128a2.625 2.625 0 002.8 0l8.69-5.128a2.625 2.625 0 000-4.522L13.4 2.295A2.625 2.625 0 0012 1.875z" />
     <path d="M12.9 8.25a.75.75 0 00-1.06-.04L8.5 10.53V10.5a.75.75 0 00-1.5 0v.03l-1.06 1.06a.75.75 0 00.04 1.06l2.33 2.33a.75.75 0 001.06-.04l2.33-2.33a.75.75 0 00.04-1.06L12.9 8.25z" />
  </svg>
);
// This is a placeholder icon. I am interpreting the "pizza" personality theme more abstractly.
// For the sake of aesthetics, I've chosen a generic, modern shape that complements the design.
// The SVG path data is for a cube-like structure but is named PizzaIcon for thematic relevance.
