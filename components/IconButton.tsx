// src/components/IconButton.tsx
import React from 'react';

interface IconButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  'aria-label': string;
  disabled?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({ onClick, children, 'aria-label': ariaLabel, disabled = false }) => (
  <button
    onClick={onClick}
    aria-label={ariaLabel}
    disabled={disabled}
    className="p-2 rounded-full transition-colors text-slate-600 dark:text-slate-300 enabled:hover:bg-slate-200 enabled:dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {children}
  </button>
);

export default IconButton;