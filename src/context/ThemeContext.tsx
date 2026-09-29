// context/ThemeContext.tsx
import { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react';

// Type definitions
interface GridWaveConfig {
  accent: string;
  accent2: string;
  contrast: number;
  pointSize: number;
}

interface Theme {
  id: string;
  name: string;
  color: string;
  category: 'dark' | 'light';
  gridwave: GridWaveConfig;
}

interface ThemePair {
  id: string;
  name: string;
  dark: Theme;
  light: Theme;
}

interface GridWaveColors {
  accent: string;
  accent2: string;
  contrast: number;
  pointSize: number;
}

interface ThemeContextValue {
  currentTheme: string;
  setCurrentTheme: (theme: string) => void;
  activeCategory: 'dark' | 'light';
  currentThemePair: string;
  themePairs: ThemePair[];
  allThemes: Theme[];
  toggleThemeMode: () => void;
  changeThemePair: (pairId: string) => void;
  getCurrentThemePair: () => ThemePair | undefined;
  getThemesForDisplay: () => Array<{
    id: string;
    name: string;
    darkColor: string;
    lightColor: string;
    currentColor: string;
  }>;
  getGridWaveColors: () => GridWaveColors;
  gridWaveColors: GridWaveColors;
}

// Theme pairs (dark + light versions of the same theme)
const themePairs: ThemePair[] = [
  {
    id: 'aqua',
    name: 'Aqua',
    dark: { 
      id: 'dark-aqua', 
      name: 'Dark Aqua', 
      color: '#5FD3C1',
      category: 'dark',
      gridwave: {
        accent: '#21F4FF',
        accent2: '#0DC09A',
        contrast: 1.3,
        pointSize: 2.5,
      }
    },
    light: { 
      id: 'light-aqua', 
      name: 'Light Aqua', 
      color: '#21F4FF',
      category: 'light',
      gridwave: {
        accent: '#21F4FF',
        accent2: '#0DC09A',
        contrast: 1.3,
        pointSize: 2.5,
      }
    }
  },
  {
    id: 'sun',
    name: 'Sun',
    dark: { 
      id: 'dark-sun', 
      name: 'Dark Sun', 
      color: '#F4D818',
      category: 'dark',
      gridwave: {
        accent: '#fbbf24',
        accent2: '#E89F38',
        contrast: 1.3,
        pointSize: 2.5,
      }
    },
    light: { 
      id: 'light-sun', 
      name: 'Light Sun', 
      color: '#F4D818',
      category: 'light',
      gridwave: {
        accent: '#F4D818',
        accent2: '#E89F38',
        contrast: 5,
        pointSize: 2.5,
      }
    }
  },
  {
    id: 'vice',
    name: 'Vice City',
    dark: { 
      id: 'dark-vice', 
      name: 'Dark Vice', 
      color: '#FC1B88',
      category: 'dark',
      gridwave: {
        accent: '#FC1B88',
        accent2: '#E63FF6',
        contrast: 1.3,
        pointSize: 2.5,
      }
    },
    light: { 
      id: 'light-vice', 
      name: 'Light Vice', 
      color: '#FC1B88',
      category: 'light',
      gridwave: {
        accent: '#FC1B88',
        accent2: '#E63FF6',
        contrast: 1.3,
        pointSize: 2.5,
      }
    }
  },
];

// Flatten themes for easy lookup
const allThemes: Theme[] = themePairs.flatMap(pair => [pair.dark, pair.light]);

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [currentTheme, setCurrentTheme] = useState<string>(() => {
    const saved = localStorage.getItem('theme');
    const theme = saved && allThemes.find(t => t.id === saved);
    return theme ? saved : 'dark-aqua';
  });
  
  const [activeCategory, setActiveCategory] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    const theme = allThemes.find(t => t.id === saved);
    return theme?.category || 'dark';
  });

  const [currentThemePair, setCurrentThemePair] = useState<string>(() => {
    const saved = localStorage.getItem('theme');
    const theme = allThemes.find(t => t.id === saved);
    const pair = themePairs.find(p => p.dark.id === theme?.id || p.light.id === theme?.id);
    return pair?.id || 'aqua';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    
    // Update active category based on current theme
    const theme = allThemes.find(t => t.id === currentTheme);
    if (theme) {
      setActiveCategory(theme.category);
      localStorage.setItem('themeCategory', theme.category);
    }
  }, [currentTheme]);

  // Get current theme colors for GridWave
  const getGridWaveColors = (): GridWaveColors => {
    const theme = allThemes.find(t => t.id === currentTheme);
    return {
      accent: theme?.gridwave?.accent || allThemes[0]?.gridwave?.accent || '#21F4FF',
      accent2: theme?.gridwave?.accent2 || allThemes[0]?.gridwave?.accent2 || '#0DC09A',
      contrast: theme?.gridwave?.contrast || 1.0,
      pointSize: theme?.gridwave?.pointSize || 2.0,
    };
  };

  // Switch between dark and light versions of the SAME theme
  const toggleThemeMode = (): void => {
    const currentPair = themePairs.find(p => p.dark.id === currentTheme || p.light.id === currentTheme);
    if (currentPair) {
      if (activeCategory === 'dark') {
        // Switch to light version of same theme
        setCurrentTheme(currentPair.light.id);
        setActiveCategory('light');
      } else {
        // Switch to dark version of same theme
        setCurrentTheme(currentPair.dark.id);
        setActiveCategory('dark');
      }
    }
  };

  // Change to a different theme pair (e.g., from aqua to sun)
  const changeThemePair = (pairId: string): void => {
    const pair = themePairs.find(p => p.id === pairId);
    if (pair) {
      setCurrentThemePair(pairId);
      if (activeCategory === 'dark') {
        setCurrentTheme(pair.dark.id);
      } else {
        setCurrentTheme(pair.light.id);
      }
    }
  };

  // Get the current theme pair
  const getCurrentThemePair = (): ThemePair | undefined => {
    return themePairs.find(p => p.dark.id === currentTheme || p.light.id === currentTheme);
  };

  // Get themes for display (shows the 3 theme pairs)
  const getThemesForDisplay = () => {
    return themePairs.map(pair => ({
      id: pair.id,
      name: pair.name,
      darkColor: pair.dark.color,
      lightColor: pair.light.color,
      currentColor: activeCategory === 'dark' ? pair.dark.color : pair.light.color
    }));
  };

  const value: ThemeContextValue = {
    currentTheme,
    setCurrentTheme,
    activeCategory,
    currentThemePair,
    themePairs,
    allThemes,
    toggleThemeMode,
    changeThemePair,
    getCurrentThemePair,
    getThemesForDisplay,
    getGridWaveColors,
    gridWaveColors: getGridWaveColors()
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};