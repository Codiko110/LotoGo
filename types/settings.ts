import { AppLanguage } from '@/utils/i18n';

export type GameMode = 'manual' | 'auto';

export type ThemeName = 'emerald' | 'royal' | 'sunset' | 'sky' | 'sand';

export interface AppSettings {
  defaultMode: GameMode;
  autoInterval: 3 | 5 | 10;
  voiceEnabled: boolean;
  vibrationEnabled: boolean;
  soundEnabled: boolean;
  theme: ThemeName;
  darkMode: boolean;
  language: AppLanguage;
}

export const DEFAULT_SETTINGS: AppSettings = {
  defaultMode: 'manual',
  autoInterval: 5,
  voiceEnabled: true,
  vibrationEnabled: true,
  soundEnabled: false,
  theme: 'emerald',
  darkMode: false,
  language: 'fr',
};
