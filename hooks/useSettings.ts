import { ReactNode, createContext, createElement, useContext, useEffect, useMemo, useState } from 'react';

import { loadSettings, saveSettings } from '@/storage/settingsStorage';
import { AppSettings, DEFAULT_SETTINGS } from '@/types/settings';
import { getPalette } from '@/utils/theme';

type SettingsContextValue = {
  settings: AppSettings;
  isReady: boolean;
  applySettings: (nextSettings: AppSettings) => Promise<void>;
  palette: ReturnType<typeof getPalette>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);
const SettingsContextProvider = SettingsContext.Provider;

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadSettings().then((loaded) => {
      setSettings(loaded);
      setIsReady(true);
    });
  }, []);

  const applySettings = async (nextSettings: AppSettings) => {
    setSettings(nextSettings);
    await saveSettings(nextSettings);
  };

  const palette = useMemo(
    () => getPalette(settings.theme, settings.darkMode),
    [settings.theme, settings.darkMode]
  );

  return createElement(
    SettingsContextProvider,
    { value: { settings, isReady, applySettings, palette } },
    children
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }

  return context;
}
