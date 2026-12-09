import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ThemeColors {
  bg: string;
  card: string;
  border: string;
  primary: string;
  onPrimary: string;
  text: string;
  subtext: string;
}

const LIGHT_COLORS: ThemeColors = {
  bg: '#F7FAFC',
  card: '#FFFFFF',
  border: '#BEC8CD',
  primary: '#005A71',
  onPrimary: '#FFFFFF',
  text: '#181C1E',
  subtext: '#3F484C',
};

const DARK_COLORS: ThemeColors = {
  bg: '#101416',
  card: '#0B0F10',
  border: '#3F484C',
  primary: '#81D1F0',
  onPrimary: '#003544',
  text: '#E0E3E5',
  subtext: '#BEC8CD',
};

interface ThemeContextValue {
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  colors: LIGHT_COLORS,
  toggleTheme: () => {},
});

const THEME_KEY = 'rabeeb_mobile_theme_v1';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    void AsyncStorage.getItem(THEME_KEY).then((val) => {
      if (val === 'dark') setIsDark(true);
    });
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      void AsyncStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        colors: isDark ? DARK_COLORS : LIGHT_COLORS,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
