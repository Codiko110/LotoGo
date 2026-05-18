import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ControlPanel } from '@/components/ControlPanel';
import { NumberBall } from '@/components/NumberBall';
import { NumberGrid } from '@/components/NumberGrid';
import { useLotoGame } from '@/hooks/useLotoGame';
import { useSettings } from '@/hooks/useSettings';
import { t } from '@/utils/i18n';

export default function HomeScreen() {
  const router = useRouter();
  const { settings, palette, isReady } = useSettings();
  const game = useLotoGame(settings);
  const tx = t(settings.language);

  const onShare = async () => {
    await Share.share({
      title: tx.shareTitle,
      message: tx.shareMessage,
    });
  };

  if (!isReady) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: palette.background }]}> 
        <Text style={{ color: palette.text }}>{tx.loading}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>Loto Voice</Text>

          <View style={styles.headerRight}>
            <Pressable
              onPress={() => onShare().catch(() => undefined)}
              style={({ pressed }) => [styles.iconBtn, { backgroundColor: palette.card, opacity: pressed ? 0.8 : 1 }]}
            >
              <Ionicons name="share-social-outline" size={21} color={palette.text} />
            </Pressable>
            <Pressable
              onPress={() => router.push('/settings')}
              style={({ pressed }) => [styles.iconBtn, { backgroundColor: palette.card, opacity: pressed ? 0.8 : 1 }]}
            >
              <Ionicons name="settings-outline" size={21} color={palette.text} />
            </Pressable>
          </View>
        </View>

        <NumberBall
          currentNumber={game.currentNumber}
          isFinished={game.isFinished}
          palette={palette}
          language={settings.language}
        />

        <ControlPanel
          mode={settings.defaultMode}
          autoRunning={game.autoRunning}
          isFinished={game.isFinished}
          drawnCount={game.drawnNumbers.length}
          onNext={() => game.drawNextNumber().catch(() => undefined)}
          onStart={game.startAuto}
          onPause={game.pauseAuto}
          onReset={game.resetGame}
          palette={palette}
          language={settings.language}
        />

        <NumberGrid
          drawnNumbers={game.drawnNumbers}
          currentNumber={game.currentNumber}
          palette={palette}
          language={settings.language}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    paddingHorizontal: 14,
    paddingTop: 10,
    gap: 12,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
