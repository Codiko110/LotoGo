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
      background: '#F2FBF7', card: '#FFFFFF', text: '#12312A', mutedText: '#4D6A62', primary: '#1E8E6A', accent: '#20B486', success: '#16A34A', danger: '#DC2626', gridIdle: '#E7F3EE', lastNumber: '#F59E0B',
    },
    dark: {
      background: '#0D1B16', card: '#142620', text: '#E8FFF6', mutedText: '#9EC6B8', primary: '#2CCF98', accent: '#2FE0A7', success: '#22C55E', danger: '#F87171', gridIdle: '#1F3A31', lastNumber: '#FBBF24',
    },
  },
  royal: {
    light: {
      background: '#F3F6FF', card: '#FFFFFF', text: '#17254A', mutedText: '#58668D', primary: '#2C56E8', accent: '#4578FF', success: '#0EA5A0', danger: '#E11D48', gridIdle: '#E6ECFE', lastNumber: '#F59E0B',
    },
    dark: {
      background: '#0F1730', card: '#1A264A', text: '#EDF1FF', mutedText: '#A8B5DE', primary: '#7AA2FF', accent: '#5C8EFF', success: '#2DD4BF', danger: '#FB7185', gridIdle: '#263766', lastNumber: '#FCD34D',
    },
  },
  sunset: {
    light: {
      background: '#FFF7F2', card: '#FFFFFF', text: '#4B2614', mutedText: '#7C4A35', primary: '#E66A29', accent: '#F58A43', success: '#16A34A', danger: '#EF4444', gridIdle: '#FEEBDD', lastNumber: '#7C3AED',
    },
    dark: {
      background: '#22120A', card: '#321C12', text: '#FFEDE1', mutedText: '#D8AF9A', primary: '#FF995E', accent: '#FF7D3A', success: '#4ADE80', danger: '#F87171', gridIdle: '#4C2B1B', lastNumber: '#A78BFA',
    },
  },
  sky: {
    light: {
      background: '#F2FAFF', card: '#FFFFFF', text: '#133242', mutedText: '#4B6B7C', primary: '#0EA5E9', accent: '#38BDF8', success: '#10B981', danger: '#EF4444', gridIdle: '#E0F2FE', lastNumber: '#F59E0B',
    },
    dark: {
      background: '#0B1B24', card: '#122A36', text: '#E8F8FF', mutedText: '#9FBECC', primary: '#43C7FF', accent: '#4BD7FF', success: '#34D399', danger: '#F87171', gridIdle: '#1B3A49', lastNumber: '#FBBF24',
    },
  },
  sand: {
    light: {
      background: '#FFFCF4', card: '#FFFFFF', text: '#3A2E1F', mutedText: '#6A5A43', primary: '#C08A2C', accent: '#D6A64D', success: '#16A34A', danger: '#DC2626', gridIdle: '#F8EFD8', lastNumber: '#2563EB',
    },
    dark: {
      background: '#1F1910', card: '#2D2417', text: '#FFF4DD', mutedText: '#CDBB9D', primary: '#E6B35B', accent: '#F0C56F', success: '#4ADE80', danger: '#F87171', gridIdle: '#463924', lastNumber: '#60A5FA',
    },
  },
};

export function getPalette(theme: ThemeName, darkMode: boolean): AppPalette {
  return darkMode ? palettes[theme].dark : palettes[theme].light;
}
