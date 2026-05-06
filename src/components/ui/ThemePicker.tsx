import { useTheme } from '../../context/ThemeContext';
import { useState } from 'react';

const ThemePicker = () => {
  const { currentTheme, setCurrentTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const current = themes.find(t => t.id === currentTheme);

  return (
    <div className="relative">
      {/* Theme Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-text-primary 
                   hover:bg-opacity-80 transition-all duration-200 shadow-md"
        aria-label="Change theme"
      >
        <span className="text-xl">{current?.icon}</span>
        <span className="hidden sm:inline">{current?.name}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          
          {/* Theme Options */}
          <div className="absolute right-0 mt-2 w-48 bg-primary rounded-lg shadow-xl z-20 
                        border border-gray-200 dark:border-gray-700 overflow-hidden">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  setCurrentTheme(theme.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-all
                  ${currentTheme === theme.id 
                    ? 'bg-accent bg-opacity-10 text-accent' 
                    : 'hover:bg-secondary text-text-primary'
                  }`}
              >
                <span className="text-xl">{theme.icon}</span>
                <span className="flex-1 text-left">{theme.name}</span>
                {currentTheme === theme.id && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ThemePicker;