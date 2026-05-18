import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ControlPanel } from '@/components/ControlPanel';
import { NumberBall } from '@/components/NumberBall';
import { NumberGrid } from '@/components/NumberGrid';
import { useLotoGame } from '@/hooks/useLotoGame';
import { useSettings } from '@/hooks/useSettings';

export default function HomeScreen() {
  const router = useRouter();
  const { settings, palette, isReady } = useSettings();
  const game = useLotoGame(settings);

  if (!isReady) {
    return (
      <SafeAreaView style={[styles.center, { backgroundColor: palette.background }]}> 
        <Text style={{ color: palette.text }}>Chargement...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: palette.text }]}>LotoGo</Text>
          </View>
          <Pressable
            onPress={() => router.push('/settings')}
            style={({ pressed }) => [styles.settingsBtn, { backgroundColor: palette.card, opacity: pressed ? 0.8 : 1 }]}
          >
            <Ionicons name="settings-outline" size={21} color={palette.text} />
          </Pressable>
        </View>

        <NumberBall currentNumber={game.currentNumber} isFinished={game.isFinished} palette={palette} />

        <ControlPanel
          mode={settings.defaultMode}
          autoRunning={game.autoRunning}
          isFinished={game.isFinished}
          onNext={() => game.drawNextNumber().catch(() => undefined)}
          onStart={game.startAuto}
          onPause={game.pauseAuto}
          palette={palette}
        />

        <Pressable
          onPress={game.resetGame}
          style={({ pressed }) => [styles.resetBtn, { backgroundColor: palette.danger, opacity: pressed ? 0.8 : 1 }]}
        >
          <Text style={styles.resetText}>Nouvelle partie</Text>
        </Pressable>

        <NumberGrid drawnNumbers={game.drawnNumbers} currentNumber={game.currentNumber} palette={palette} />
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
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtn: {
    minHeight: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    color: '#FFF',
    fontWeight: '700',
  },
});
