import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';

import { AppSettings, GameMode } from '@/types/settings';

const MAX_NUMBER = 90;
const HISTORY_LENGTH = 20;

function randomFromPool(pool: number[]) {
  return pool[Math.floor(Math.random() * pool.length)];
}

export function useLotoGame(settings: AppSettings) {
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [mode, setMode] = useState<GameMode>(settings.defaultMode);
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
        await Speech.speak(`Numero ${value}`, { language: 'fr-FR', rate: 0.95 });
      }
      if (settings.vibrationEnabled) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    },
    [settings.vibrationEnabled, settings.voiceEnabled]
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
    setMode(settings.defaultMode);
  }, [clearAuto, settings.defaultMode]);

  const pauseAuto = useCallback(() => {
    clearAuto();
  }, [clearAuto]);

  const stopAuto = useCallback(() => {
    clearAuto();
    resetGame();
  }, [clearAuto, resetGame]);

  const startAuto = useCallback(() => {
    if (isFinished) {
      return;
    }

    setMode('auto');
    setAutoRunning(true);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      drawNextNumber().catch(() => undefined);
    }, settings.autoInterval * 1000);
  }, [drawNextNumber, isFinished, settings.autoInterval]);

  useEffect(() => {
    setMode(settings.defaultMode);
  }, [settings.defaultMode]);

  useEffect(() => {
    if (autoRunning && mode === 'auto') {
      startAuto();
    }
  }, [autoRunning, mode, settings.autoInterval, startAuto]);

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

  const lastNumbers = useMemo(
    () => [...drawnNumbers].slice(-HISTORY_LENGTH).reverse(),
    [drawnNumbers]
  );

  return {
    drawnNumbers,
    currentNumber,
    lastNumbers,
    isFinished,
    mode,
    autoRunning,
    drawNextNumber,
    resetGame,
    pauseAuto,
    startAuto,
    stopAuto,
    setMode,
  };
}
