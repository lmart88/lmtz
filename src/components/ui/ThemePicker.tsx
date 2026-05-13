import { useTheme } from '../../context/ThemeContext';

const ThemePicker = () => {
  const { 
    activeCategory,
    currentTheme,
    themePairs,
    toggleThemeMode,
    changeThemePair,
    getCurrentThemePair 
  } = useTheme();

  const currentPair = getCurrentThemePair();
  const themesForDisplay = themePairs;

  return (
    <div className="relative flex gap-4 items-center justify-center px-4 z-50">
      
      {/* Sun - Switch to Light Mode */}
      <div className="flex items-center self-stretch">
        {activeCategory === 'light' ? (
          <div className="overflow-clip relative shrink-0 w-6 h-6">
            <button 
              onClick={toggleThemeMode}
              className="w-full h-full transition-all duration-200"
              title="Switch to Dark Mode"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--color-primary)]">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
              </svg>
            </button>
          </div>
        ) : (
          <button 
          onClick={toggleThemeMode}
          className="aspect-square block cursor-pointer h-6 overflow-clip relative shrink-0 transition-all duration-200"
          title="Switch to Light Mode"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--color-primary)]">
            <circle cx="12" cy="12" r="5" fill="currentColor" />
            <path
              d="M12 1v2M12 21v2M1 12h2M21 12h2M3.34 3.34l1.41 1.41M19.07 19.07l1.41 1.41M3.34 20.66l1.41-1.41M19.07 4.93l1.41-1.41"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
        )}
        
      </div>
      
      {/* Theme Colors - Radio Buttons for the 3 theme pairs */}
      <div className="absolute top-0 flex gap-3 items-center justify-center relative shrink-0">
        {themesForDisplay.map((pair) => {
          const isActive = currentPair?.id === pair.id;
          const themeColor = activeCategory === 'dark' ? pair.dark.color : pair.light.color;
          
          return (
            <label
              key={pair.id}
              className={`
                relative size-4 rounded-full cursor-pointer
                transition-all duration-200 hover:scale-110
                ${isActive ? 'scale-110' : 'opacity-80 hover:opacity-100'}
              `}
              style={{ 
                border: `2px solid ${themeColor}`,
                backgroundColor: 'transparent'
              }}
              title={`${pair.name} (${activeCategory === 'dark' ? 'Dark' : 'Light'} Mode)`}
            >
              <input
                type="radio"
                name="theme-color"
                value={pair.id}
                checked={isActive}
                onChange={() => changeThemePair(pair.id)}
                className="absolute inset-0 w-3 h-3 opacity-0 cursor-pointer"
                aria-label={`Select ${pair.name} theme`}
              />
              
              {/* Radio button inner circle for checked state - matches theme color */}
              {isActive && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-2 h-2 rounded-full shadow-sm transition-all duration-200"
                    style={{ backgroundColor: themeColor }}
                  />
                </div>
              )}
              
              {/* Hover preview of both modes */}
              {/* <div className="absolute inset-0 rounded-full overflow-hidden opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                <div className="w-1/2 h-full absolute left-0" style={{ backgroundColor: pair.dark.color }} />
                <div className="w-1/2 h-full absolute right-0" style={{ backgroundColor: pair.light.color }} />
              </div> */}
            </label>
          );
        })}
      </div>

    </div>
  );
};

export default ThemePicker;