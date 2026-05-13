import { ThemeName } from '@/types/settings';

export interface AppPalette {
  background: string;
  card: string;
  text: string;
  mutedText: string;
  primary: string;
  accent: string;
  success: string;
  danger: string;
  gridIdle: string;
  lastNumber: string;
}

const palettes: Record<ThemeName, { light: AppPalette; dark: AppPalette }> = {
  emerald: {
    light: {
      background: '#F2FBF7',
      card: '#FFFFFF',
      text: '#12312A',
      mutedText: '#4D6A62',
      primary: '#1E8E6A',
      accent: '#20B486',
      success: '#16A34A',
      danger: '#DC2626',
      gridIdle: '#E7F3EE',
      lastNumber: '#F59E0B',
    },
    dark: {
      background: '#0E1714',
      card: '#16231F',
      text: '#E5FFF6',
      mutedText: '#9FC2B7',
      primary: '#35D39B',
      accent: '#10B981',
      success: '#22C55E',
      danger: '#F87171',
      gridIdle: '#1F332D',
      lastNumber: '#FBBF24',
    },
  },
  royal: {
    light: {
      background: '#F3F6FF',
      card: '#FFFFFF',
      text: '#17254A',
      mutedText: '#58668D',
      primary: '#2C56E8',
      accent: '#4578FF',
      success: '#0EA5A0',
      danger: '#E11D48',
      gridIdle: '#E6ECFE',
      lastNumber: '#F59E0B',
    },
    dark: {
      background: '#10162A',
      card: '#1A2442',
      text: '#E9EEFF',
      mutedText: '#A4B2DC',
      primary: '#7AA2FF',
      accent: '#5F8DFF',
      success: '#2DD4BF',
      danger: '#FB7185',
      gridIdle: '#243157',
      lastNumber: '#FCD34D',
    },
  },
  sunset: {
    light: {
      background: '#FFF7F2',
      card: '#FFFFFF',
      text: '#4B2614',
      mutedText: '#7C4A35',
      primary: '#E66A29',
      accent: '#F58A43',
      success: '#16A34A',
      danger: '#EF4444',
      gridIdle: '#FEEBDD',
      lastNumber: '#7C3AED',
    },
    dark: {
      background: '#21120B',
      card: '#2F1B11',
      text: '#FFECE0',
      mutedText: '#D7AD97',
      primary: '#FF9B5F',
      accent: '#FB7E37',
      success: '#4ADE80',
      danger: '#F87171',
      gridIdle: '#4A2A1A',
      lastNumber: '#A78BFA',
    },
  },
};

export function getPalette(theme: ThemeName, darkMode: boolean): AppPalette {
  return darkMode ? palettes[theme].dark : palettes[theme].light;
}
