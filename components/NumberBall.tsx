import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';

import { AppPalette } from '@/utils/theme';

type Props = {
  currentNumber: number | null;
  isFinished: boolean;
  palette: AppPalette;
};

export function NumberBall({ currentNumber, isFinished, palette }: Props) {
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
          Partie terminee
        </Animated.Text>
      )}

      {!currentNumber && !isFinished && (
        <Animated.Text entering={FadeIn.duration(300)} style={[styles.hintText, { color: palette.mutedText }]}>
          Appuyez sur NEXT pour commencer
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginVertical: 16,
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  numberText: {
    fontSize: 82,
    color: '#FFF',
    fontWeight: '800',
  },
  finishedText: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '700',
  },
  hintText: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: '500',
  },
});
