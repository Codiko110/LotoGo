import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GameMode } from '@/types/settings';
import { AppPalette } from '@/utils/theme';

type Props = {
  mode: GameMode;
  autoRunning: boolean;
  isFinished: boolean;
  onModeChange: (mode: GameMode) => void;
  onNext: () => void;
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  palette: AppPalette;
};

function Btn({ label, onPress, color, disabled = false }: { label: string; onPress: () => void; color: string; disabled?: boolean }) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.btn, { backgroundColor: color, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 }]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

export function ControlPanel({
  mode,
  autoRunning,
  isFinished,
  onModeChange,
  onNext,
  onStart,
  onPause,
  onStop,
  palette,
}: Props) {
  return (
    <View style={[styles.card, { backgroundColor: palette.card }]}> 
      <View style={styles.switchRow}>
        <Btn label="MANUEL" onPress={() => onModeChange('manual')} color={mode === 'manual' ? palette.primary : palette.gridIdle} />
        <Btn label="AUTO" onPress={() => onModeChange('auto')} color={mode === 'auto' ? palette.primary : palette.gridIdle} />
      </View>

      {mode === 'manual' ? (
        <Btn label="NEXT" onPress={onNext} color={palette.accent} disabled={isFinished} />
      ) : (
        <View style={styles.switchRow}>
          <Btn label="START" onPress={onStart} color={palette.success} disabled={isFinished || autoRunning} />
          <Btn label="PAUSE" onPress={onPause} color={palette.lastNumber} disabled={!autoRunning} />
          <Btn label="STOP" onPress={onStop} color={palette.danger} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 12,
    gap: 10,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  switchRow: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFF',
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
