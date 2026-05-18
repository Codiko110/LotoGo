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

const palettes: Record<ThemeName, AppPalette> = {
  emerald: {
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
  royal: {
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
  sunset: {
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
  sky: {
    background: '#F2FAFF',
    card: '#FFFFFF',
    text: '#133242',
    mutedText: '#4B6B7C',
    primary: '#0EA5E9',
    accent: '#38BDF8',
    success: '#10B981',
    danger: '#EF4444',
    gridIdle: '#E0F2FE',
    lastNumber: '#F59E0B',
  },
  sand: {
    background: '#FFFCF4',
    card: '#FFFFFF',
    text: '#3A2E1F',
    mutedText: '#6A5A43',
    primary: '#C08A2C',
    accent: '#D6A64D',
    success: '#16A34A',
    danger: '#DC2626',
    gridIdle: '#F8EFD8',
    lastNumber: '#2563EB',
  },
};

export function getPalette(theme: ThemeName): AppPalette {
  return palettes[theme];
}
