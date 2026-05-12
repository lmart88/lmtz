import { useTheme } from '../../context/ThemeContext';

const ThemePicker = ({ onThemeChange }: { onThemeChange?: (themeId: string) => void }) => {
  const themeData = useTheme() as { currentTheme: string; setCurrentTheme: (id: string) => void; themes: any[] };
  const { currentTheme, setCurrentTheme, themes } = themeData;

  const handleThemeChange = (themeId : string) => {
    setCurrentTheme(themeId);
    if (onThemeChange) {
      onThemeChange(themeId);
    }
  };

  return (
    <div className="absolute left-[40%] flex gap-6 items-center justify-center left-1/2 px-4">
      {/* Sun */}
      <div className="flex flex-row items-center self-stretch">
        <button className="aspect-square block cursor-pointer h-6 overflow-clip relative shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--color-primary)]">
            <circle cx="12" cy="12" r="5" fill="currentColor" />
            <path
              d="M12 1v2M12 21v2M1 12h2M21 12h2M3.34 3.34l1.41 1.41M19.07 19.07l1.41 1.41M3.34 20.66l1.41-1.41M19.07 4.93l1.41-1.41"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
      </div>

      {/* Colors */}
       <div className="flex gap-4 items-center justify-center relative shrink-0">
        {themes.map((theme) => (
          <input 
            key={theme.id} type="radio" name="radio-colors"
            style={{ borderColor: theme.color }}
            checked={currentTheme === theme.id}
            onChange={() => handleThemeChange(theme.id)}
            className={`
              size-5 appearance-none rounded-full border-1
              cursor-pointer flex items-center justify-center
              before:content-[''] before:block before:size-2.5 
              before:rounded-full before:scale-0 checked:before:scale-100
              before:transition-transform before:duration-150
              before:bg-[var(--color-accent)] checked:before:bg-[var(--color-accent)]
            `} 
          />
        ))}
      </div>

      {/* Moon */}
      <div className="overflow-clip relative shrink-0 w-6 h-6">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--color-primary)]">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
};

export default ThemePicker;