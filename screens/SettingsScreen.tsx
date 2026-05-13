import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useSettings } from '@/hooks/useSettings';
import { AppSettings, ThemeName } from '@/types/settings';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.controls}>{children}</View>
    </View>
  );
}

function Chip({
  active,
  label,
  onPress,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && { opacity: 0.8 }]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, updateSettings, palette, isReady } = useSettings();

  if (!isReady) {
    return null;
  }

  const setTheme = (theme: ThemeName) => updateSettings({ theme });

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: palette.primary }]}>Retour</Text>
        </Pressable>

        <Text style={[styles.title, { color: palette.text }]}>Parametres</Text>

        <View style={[styles.card, { backgroundColor: palette.card }]}> 
          <Row label="Mode par defaut">
            <View style={styles.inline}>
              <Chip active={settings.defaultMode === 'manual'} label="Manuel" onPress={() => updateSettings({ defaultMode: 'manual' })} />
              <Chip active={settings.defaultMode === 'auto'} label="Auto" onPress={() => updateSettings({ defaultMode: 'auto' })} />
            </View>
          </Row>

          <Row label="Intervalle auto">
            <View style={styles.inline}>
              {[3, 5, 10].map((value) => (
                <Chip
                  key={value}
                  active={settings.autoInterval === value}
                  label={`${value}s`}
                  onPress={() => updateSettings({ autoInterval: value as AppSettings['autoInterval'] })}
                />
              ))}
            </View>
          </Row>

          <Row label="Voix">
            <Switch value={settings.voiceEnabled} onValueChange={(voiceEnabled) => updateSettings({ voiceEnabled })} />
          </Row>

          <Row label="Vibration">
            <Switch value={settings.vibrationEnabled} onValueChange={(vibrationEnabled) => updateSettings({ vibrationEnabled })} />
          </Row>

          <Row label="Effet sonore (bonus)">
            <Switch value={settings.soundEnabled} onValueChange={(soundEnabled) => updateSettings({ soundEnabled })} />
          </Row>

          <Row label="Mode sombre">
            <Switch value={settings.darkMode} onValueChange={(darkMode) => updateSettings({ darkMode })} />
          </Row>

          <Row label="Theme">
            <View style={styles.inline}>
              <Chip active={settings.theme === 'emerald'} label="Emerald" onPress={() => setTheme('emerald')} />
              <Chip active={settings.theme === 'royal'} label="Royal" onPress={() => setTheme('royal')} />
              <Chip active={settings.theme === 'sunset'} label="Sunset" onPress={() => setTheme('sunset')} />
            </View>
          </Row>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 14,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
  },
  backText: {
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  card: {
    borderRadius: 14,
    padding: 14,
    gap: 14,
  },
  row: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
  },
  controls: {
    minHeight: 40,
    justifyContent: 'center',
  },
  inline: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: '#111827',
  },
  chipText: {
    color: '#374151',
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#FFF',
  },
});
