import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';

import { AppSettings } from '@/types/settings';

const MAX_NUMBER = 90;

function randomFromPool(pool: number[]) {
  return pool[Math.floor(Math.random() * pool.length)];
}

export function useLotoGame(settings: AppSettings) {
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [autoRunning, setAutoRunning] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const remainingPool = useMemo(() => {
    const drawnSet = new Set(drawnNumbers);
    return Array.from({ length: MAX_NUMBER }, (_, idx) => idx + 1).filter(
      (value) => !drawnSet.has(value)
    );
  }, [drawnNumbers]);

  const isFinished = remainingPool.length === 0;

  const clearAuto = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setAutoRunning(false);
  }, []);

  const announceNumber = useCallback(
    async (value: number) => {
      if (settings.voiceEnabled) {
        await Speech.speak(String(value), {
          language: settings.language === 'fr' ? 'fr-FR' : 'en-US',
          rate: 0.95,
        });
      }
      if (settings.vibrationEnabled) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    },
    [settings.language, settings.vibrationEnabled, settings.voiceEnabled]
  );

  const drawNextNumber = useCallback(async () => {
    if (remainingPool.length === 0) {
      clearAuto();
      return;
    }

    const next = randomFromPool(remainingPool);
    setDrawnNumbers((prev) => [...prev, next]);
    setCurrentNumber(next);
    await announceNumber(next);
  }, [announceNumber, clearAuto, remainingPool]);

  const resetGame = useCallback(() => {
    clearAuto();
    setDrawnNumbers([]);
    setCurrentNumber(null);
  }, [clearAuto]);

  const pauseAuto = useCallback(() => {
    clearAuto();
  }, [clearAuto]);

  const startAuto = useCallback(() => {
    if (isFinished) {
      return;
    }

    setAutoRunning(true);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      drawNextNumber().catch(() => undefined);
    }, settings.autoInterval * 1000);
  }, [drawNextNumber, isFinished, settings.autoInterval]);

  useEffect(() => {
    if (autoRunning) {
      startAuto();
    }
  }, [autoRunning, settings.autoInterval, startAuto]);

  useEffect(() => {
    if (isFinished) {
      clearAuto();
    }
  }, [clearAuto, isFinished]);

  useEffect(
    () => () => {
      clearAuto();
      Speech.stop();
    },
    [clearAuto]
  );

  return {
    drawnNumbers,
    currentNumber,
    isFinished,
    autoRunning,
    drawNextNumber,
    resetGame,
    pauseAuto,
    startAuto,
  };
}
