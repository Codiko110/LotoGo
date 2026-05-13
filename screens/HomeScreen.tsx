import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ControlPanel } from '@/components/ControlPanel';
import { HistoryStrip } from '@/components/HistoryStrip';
import { NumberBall } from '@/components/NumberBall';
import { NumberGrid } from '@/components/NumberGrid';
import { useLotoGame } from '@/hooks/useLotoGame';
import { useSettings } from '@/hooks/useSettings';

export default function HomeScreen() {
  const router = useRouter();
  const { settings, updateSettings, palette, isReady } = useSettings();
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
            <Text style={[styles.title, { color: palette.text }]}>LotoGo Pro</Text>
            <Text style={{ color: palette.mutedText }}>Systeme loto / bingo professionnel</Text>
          </View>
          <Pressable
            onPress={() => router.push('/settings')}
            style={({ pressed }) => [styles.settingsBtn, { backgroundColor: palette.card, opacity: pressed ? 0.8 : 1 }]}
          >
            <Text style={{ color: palette.text, fontWeight: '700' }}>Settings</Text>
          </Pressable>
        </View>

        <NumberBall currentNumber={game.currentNumber} isFinished={game.isFinished} palette={palette} />

        <HistoryStrip history={game.lastNumbers} palette={palette} />

        <ControlPanel
          mode={game.mode}
          autoRunning={game.autoRunning}
          isFinished={game.isFinished}
          onModeChange={game.setMode}
          onNext={() => game.drawNextNumber().catch(() => undefined)}
          onStart={game.startAuto}
          onPause={game.pauseAuto}
          onStop={game.stopAuto}
          palette={palette}
        />

        <View style={styles.footerButtons}>
          <Pressable
            onPress={game.resetGame}
            style={({ pressed }) => [styles.resetBtn, { backgroundColor: palette.danger, opacity: pressed ? 0.8 : 1 }]}
          >
            <Text style={styles.resetText}>Nouvelle partie</Text>
          </Pressable>

          <Pressable
            onPress={() => updateSettings({ darkMode: !settings.darkMode })}
            style={({ pressed }) => [styles.darkBtn, { backgroundColor: palette.card, opacity: pressed ? 0.8 : 1 }]}
          >
            <Text style={{ color: palette.text, fontWeight: '700' }}>{settings.darkMode ? 'Mode clair' : 'Mode sombre'}</Text>
          </Pressable>
        </View>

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
    padding: 16,
    gap: 18,
    paddingBottom: 40,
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
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  footerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  resetBtn: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkBtn: {
    flex: 1,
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
