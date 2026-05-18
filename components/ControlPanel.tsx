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
  const iconColor = primary ? '#FFFFFF' : '#111827';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.iconBtn,
        {
          backgroundColor: bg,
          opacity: disabled ? 0.5 : pressed ? 0.75 : 1,
          borderColor: primary ? palette.success : '#D1D5DB',
        },
      ]}
    >
      <Ionicons name={icon} size={18} color={iconColor} />
      <Text style={[styles.iconLabel, { color: iconColor }]} numberOfLines={1}>
        {label}
      </Text>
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

        <IconBtn icon="refresh" label={tx.reset} onPress={onReset} palette={palette} />
      </View>

      <View style={[styles.counterBubble, { backgroundColor: palette.primary }]}> 
        <Text style={styles.counterText}>{drawnCount}/90</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 10,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    position: 'relative',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 8,
    paddingBottom: 14,
  },
  iconBtn: {
    flex: 1,
    minHeight: 50,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingHorizontal: 2,
  },
  iconLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
  counterBubble: {
    position: 'absolute',
    right: 10,
    bottom: 7,
    minWidth: 52,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  counterText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 11,
  },
});
