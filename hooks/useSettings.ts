import { useCallback, useEffect, useMemo, useState } from 'react';

import { loadSettings, saveSettings } from '@/storage/settingsStorage';
import { AppSettings, DEFAULT_SETTINGS } from '@/types/settings';
import { getPalette } from '@/utils/theme';

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadSettings().then((loaded) => {
      setSettings(loaded);
      setIsReady(true);
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((previous) => {
      const next = { ...previous, ...patch };
      saveSettings(next).catch(() => undefined);
      return next;
    });
  }, []);

  const palette = useMemo(
    () => getPalette(settings.theme, settings.darkMode),
    [settings.theme, settings.darkMode]
  );

  return { settings, updateSettings, palette, isReady };
}
