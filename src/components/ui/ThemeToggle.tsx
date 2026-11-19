import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  isDark,
  onToggle,
  className = ''
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`p-2 rounded-lg transition-all duration-200 border cursor-pointer flex items-center justify-center ${
        isDark
          ? 'bg-[#1B1E1C] border-[#2E3631] text-[#E09F50] hover:bg-[#252A27]'
          : 'bg-white border-[#E8E5DD] text-[#4E6B56] hover:bg-[#F5F3EC]'
      } ${className}`}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Sun className="w-4 h-4 transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};
