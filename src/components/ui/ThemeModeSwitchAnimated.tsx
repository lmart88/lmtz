// components/ThemeModeSwitchAnimated.jsx
import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

const ThemeModeSwitchAnimated = () => {
  const { activeCategory, toggleThemeMode } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    toggleThemeMode();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className="relative inline-flex items-center group border-border"
      role="switch"
      aria-checked={activeCategory === 'dark'}
    >
      {/* Track */}
      <div className={`
        relative w-20 h-10 border-border rounded-full transition-all duration-300
        ${activeCategory === 'dark' 
          ? 'bg-gradient-to-r from-slate-700 to-slate-900' 
          : 'bg-gradient-to-r from-sky-400 to-blue-500'
        }
        shadow-inner overflow-hidden
      `}>
        {/* Animated background particles (optional) */}
        <div className={`
          absolute inset-0 transition-opacity duration-300
          ${activeCategory === 'dark' ? 'opacity-100' : 'opacity-0'}
        `}>
          <div className="absolute top-1 left-2 w-1 h-1 bg-white rounded-full opacity-40 animate-pulse" />
          <div className="absolute bottom-2 right-3 w-0.5 h-0.5 bg-white rounded-full opacity-30" />
          <div className="absolute top-3 right-1 w-0.5 h-0.5 bg-white rounded-full opacity-25" />
        </div>
        
        <div className={`
          absolute inset-0 transition-opacity duration-300
          ${activeCategory === 'dark' ? 'opacity-0' : 'opacity-100'}
        `}>
          <div className="absolute top-1 right-2 w-1 h-1 bg-yellow-200 rounded-full opacity-60" />
        </div>
      </div>

      {/* Knob */}
      <div className={`
        absolute top-1 w-8 h-8 rounded-full
        transition-all duration-500 ease-out transform
        flex items-center justify-center
        ${activeCategory === 'dark' 
          ? 'translate-x-11 bg-gradient-to-br from-indigo-500 to-purple-600' 
          : 'translate-x-1 bg-gradient-to-br from-amber-400 to-orange-500'
        }
        shadow-lg
        ${isAnimating ? 'scale-95' : 'scale-100'}
        group-hover:scale-105
      `}>
        <div className={`
          transition-all duration-200
          ${isAnimating ? 'rotate-12' : 'rotate-0'}
        `}>
          {activeCategory === 'dark' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white">
              <circle cx="12" cy="12" r="5" fill="currentColor" />
              <path d="M12 1v2M12 21v2M1 12h2M21 12h2M3.34 3.34l1.41 1.41M19.07 19.07l1.41 1.41M3.34 20.66l1.41-1.41M19.07 4.93l1.41-1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </div>
      </div>

      {/* Ripple effect on click */}
      {isAnimating && (
        <div className="absolute inset-0 rounded-full bg-white opacity-20 animate-ping" />
      )}
    </button>
  );
};

export default ThemeModeSwitchAnimated;