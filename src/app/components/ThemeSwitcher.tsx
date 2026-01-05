import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0EA5E9] bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] dark:from-[#1F2937] dark:to-[#111827]"
      aria-label="Toggle theme"
    >
      <div className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center ${
        theme === 'dark' ? 'translate-x-7' : 'translate-x-0'
      }`}>
        {theme === 'light' ? (
          <Sun className="w-4 h-4 text-[#F59E0B]" />
        ) : (
          <Moon className="w-4 h-4 text-[#6366F1]" />
        )}
      </div>
    </button>
  );
}
