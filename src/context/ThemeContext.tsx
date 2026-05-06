import { createContext, useState, useContext, useEffect } from 'react';

const themes = [
  { id: 'dark-aqua', name: 'Dark Aqua', icon: '☀️', color: '#21F4FF' },
  { id: 'dark-sun', name: 'Dark Sun', icon: '🌙', color: '#F4D818' },
  { id: 'dark-vice', name: 'Dark Vice', icon: '🎨', color: '#FC1B88' },
  { id: 'light-aqua', name: 'Light Aqua', icon: '🎨', color: '#21F4FF' },
  { id: 'light-sun', name: 'Light Sun', icon: '☀️', color: '#F4D818' },
  { id: 'light-vice', name: 'Light Vice', icon: '🎨', color: '#FC1B88' },
];

interface ThemeContextType {
  currentTheme: string;
  setCurrentTheme: (theme: string) => void;
  themes: typeof themes;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved && themes.find(t => t.id === saved) ? saved : 'dark-vice';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
};