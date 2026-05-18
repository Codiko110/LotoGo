import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';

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
        style={[styles.circle, { backgroundColor: palette.primary, shadowColor: palette.primary }]}
      >
        <Text style={styles.numberText}>{currentNumber ?? '--'}</Text>
      </Animated.View>

      {isFinished && (
        <Animated.Text entering={FadeInDown.duration(300)} style={[styles.finishedText, { color: palette.success }]}> 
          {tx.finished}
        </Animated.Text>
      )}

      {!currentNumber && !isFinished && (
        <Animated.Text entering={FadeIn.duration(300)} style={[styles.hintText, { color: palette.mutedText }]}>
          {tx.nextHint}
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
  circle: {
    width: 124,
    height: 124,
    borderRadius: 62,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  numberText: {
    fontSize: 48,
    color: '#FFF',
    fontWeight: '800',
  },
  finishedText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
  },
  hintText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
  },
});
