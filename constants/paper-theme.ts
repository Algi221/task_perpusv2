import {MD3LightTheme, MD3DarkTheme} from 'react-native-paper';

export const PaperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366f1',
    secondary: '#a855f7',
    tertiary: '#f43f5e',
    error: '#ef4444',
    background: '#f8fafc',
    surface: '#ffffff',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onTertiary: '#ffffff',
    onError: '#ffffff',
    onBackground: '#0f172a',
    onSurface: '#1e293b',
    outline: '#e2e8f0',
  },
  roundness: 16,
};

export const PaperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#818cf8',
    secondary: '#c084fc',
    tertiary: '#fb7185',
    error: '#f87171',
    background: '#0f172a',
    surface: '#1e293b',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onTertiary: '#ffffff',
    onError: '#ffffff',
    onBackground: '#f8fafc',
    onSurface: '#f1f5f9',
    outline: '#334155',
  },
  roundness: 16,
};

// Keep for backward compatibility
export const PaperTheme = PaperLightTheme;
