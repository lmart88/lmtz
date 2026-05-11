// hooks/useThemeGradientTransition.js
import { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

export const useThemeGradientTransition = (elementRef, duration = 400) => {
  const { currentTheme, themes } = useTheme();
  
  useEffect(() => {
    if (!elementRef.current) return;
    
    const element = elementRef.current;
    const computedStyle = getComputedStyle(element);
    const currentGradient = computedStyle.backgroundImage;
    
    // Get target gradient from new theme
    const targetGradient = `linear-gradient(135deg, 
      ${getComputedStyle(document.documentElement).getPropertyValue('--gradient-start')},
      ${getComputedStyle(document.documentElement).getPropertyValue('--gradient-mid')},
      ${getComputedStyle(document.documentElement).getPropertyValue('--gradient-end')}
    )`;
    
    // Animate gradient transition
    const animation = element.animate(
      {
        backgroundImage: [currentGradient, targetGradient],
      },
      {
        duration: duration,
        easing: 'cubic-bezier(0.2, 0.9, 0.4, 1.1)',
        fill: 'forwards',
      }
    );
    
    return () => animation.cancel();
  }, [currentTheme, elementRef, duration]);
};