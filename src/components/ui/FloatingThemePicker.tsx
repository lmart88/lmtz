// components/FloatingThemePicker.jsx
import { useState } from 'react';
import ThemePicker from './ThemePicker';

export const FloatingThemePicker = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex items-center align-middle z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-24 h-24 rounded-full bg-accent text-primary shadow-lg 
                   flex items-center justify-center hover:scale-110 transition-all duration-200"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 5v2M12 17v2M5 12H3M21 12h-2M7.05 7.05L5.636 5.636M16.95 16.95l1.414 1.414M7.05 16.95l-1.414 1.414M16.95 7.05l1.414-1.414" />
        </svg>
      </button>
      
      {/* Theme Picker Panel */}
      {isOpen && (
        <div className="absolute animate-slide-up">
          <ThemePicker />
        </div>
      )}
    </div>
  );
};
