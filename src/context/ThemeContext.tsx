import { createContext, useState, useContext, useEffect } from 'react';

const themes = [
  { 
    id: 'dark-aqua', 
    name: 'Dark Aqua', 
    color: '#5FD3C1',
    gridwave: {
      background: '#0d1214',
      accent: '#21F4FF',
      accent2: '#0DC09A',
    }
  },
  { 
    id: 'dark-sun', 
    name: 'Dark Sun', 
    color: '#F4D818',
    gridwave: {
      background: '#0d1214',
      accent: '#fbbf24',
      accent2: '#E89F38',
    }
  },
  { 
    id: 'dark-vice', 
    name: 'Vice City', 
    color: '#FC1B88',
    gridwave: {
      background: '#0d1214',
      accent: '#FC1B88',
      accent2: '#E63FF6',
    }
  },
  { 
    id: 'light-aqua', 
    name: 'Light Aqua', 
    color: '#21F4FF',
    gridwave: {
      background: '#F7FCFE',
      accent: '#005458',
      accent2: '#04735b',
    }
  },
  { 
    id: 'light-sun', 
    name: 'Light Sun', 
    color: '#F4D818',
    gridwave: {
      background: '#F7FCFE',
      accent: '#453c05',
      accent2: '#442b08',
    }
  },
];

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved && themes.find(t => t.id === saved) ? saved : 'dark-aqua';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  // Get current theme colors for GridWave
  const getGridWaveColors = () => {
    const theme = themes.find(t => t.id === currentTheme);
    return theme?.gridwave || themes[0].gridwave;
  };

  const value = {
    currentTheme,
    setCurrentTheme,
    themes,
    getGridWaveColors,
    gridWaveColors: getGridWaveColors()
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};