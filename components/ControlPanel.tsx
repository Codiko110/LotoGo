import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GameMode } from '@/types/settings';
import { AppLanguage, t } from '@/utils/i18n';
import { AppPalette } from '@/utils/theme';

type Props = {
  mode: GameMode;
  autoRunning: boolean;
  isFinished: boolean;
  drawnCount: number;
  onNext: () => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  palette: AppPalette;
  language: AppLanguage;
};

function IconBtn({
  icon,
  label,
  onPress,
  disabled,
  palette,
  primary = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  palette: AppPalette;
  primary?: boolean;
}) {
  const bg = primary ? palette.success : '#FFFFFF';
  const iconColor = primary ? '#FFFFFF' : palette.text;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.iconBtn,
        {
          backgroundColor: bg,
          opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
          borderColor: primary ? palette.success : '#E5E7EB',
        },
      ]}
    >
      <Ionicons name={icon} size={20} color={iconColor} />
      <Text style={[styles.iconLabel, { color: iconColor }]}>{label}</Text>
    </Pressable>
  );
}

export function ControlPanel({
  mode,
  autoRunning,
  isFinished,
  drawnCount,
  onNext,
  onStart,
  onPause,
  onReset,
  palette,
  language,
}: Props) {
  const tx = t(language);

  return (
    <View style={[styles.card, { backgroundColor: palette.card }]}> 
      <View style={styles.topRow}>
        <Text style={[styles.counterLabel, { color: palette.mutedText }]}>{tx.draws}</Text>
        <Text style={[styles.counterValue, { color: palette.text }]}>{drawnCount}/90</Text>
      </View>

      <View style={styles.actionsRow}>
        {mode === 'manual' ? (
          <IconBtn
            icon="play"
            label={tx.next}
            onPress={onNext}
            disabled={isFinished}
            palette={palette}
            primary
          />
        ) : (
          <>
            <IconBtn
              icon="play"
              label={tx.start}
              onPress={onStart}
              disabled={isFinished || autoRunning}
              palette={palette}
              primary
            />
            <IconBtn
              icon="pause"
              label={tx.pause}
              onPress={onPause}
              disabled={!autoRunning}
              palette={palette}
            />
          </>
        )}

        <IconBtn
          icon="refresh"
          label={tx.reset}
          onPress={onReset}
          palette={palette}
        />
      </View>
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  counterLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  counterValue: {
    fontSize: 20,
    fontWeight: '800',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },
  iconBtn: {
    flex: 1,
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
