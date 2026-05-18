import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { AppLanguage, t } from '@/utils/i18n';
import { AppPalette } from '@/utils/theme';

type Props = {
  currentNumber: number | null;
  isFinished: boolean;
  palette: AppPalette;
  language: AppLanguage;
};

export function NumberBall({ currentNumber, isFinished, palette, language }: Props) {
  const tx = t(language);

  return (
    <View style={styles.wrapper}>
      <Animated.View
        entering={ZoomIn.duration(350)}
        key={currentNumber ?? 'empty'}
        style={[styles.shell, { backgroundColor: palette.primary, shadowColor: palette.primary }]}
      >
        <View style={styles.rim} />
        <View style={styles.highlight} />
        <View style={styles.innerShadow} />
        <Text style={styles.numberText}>{currentNumber ?? '--'}</Text>
      </Animated.View>

      {isFinished && (
        <Animated.Text entering={FadeInDown.duration(300)} style={[styles.finishedText, { color: palette.success }]}>
          {tx.finished}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginVertical: 4,
  },
  shell: {
    width: 132,
    height: 132,
    borderRadius: 66,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },
  rim: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 66,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.26)',
  },
  highlight: {
    position: 'absolute',
    top: 14,
    left: 18,
    width: 48,
    height: 18,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.35)',
    transform: [{ rotate: '-18deg' }],
  },
  innerShadow: {
    position: 'absolute',
    bottom: -10,
    right: -8,
    width: 86,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(0,0,0,0.24)',
    transform: [{ rotate: '18deg' }],
  },
  numberText: {
    fontSize: 46,
    color: '#FFFFFF',
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  finishedText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
  },
});
