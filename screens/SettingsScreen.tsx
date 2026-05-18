import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useSettings } from '@/hooks/useSettings';
import { AppSettings, ThemeName } from '@/types/settings';
import { t } from '@/utils/i18n';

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
  const { settings, applySettings, palette, isReady } = useSettings();
  const [draft, setDraft] = useState<AppSettings>(settings);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  if (!isReady) {
    return null;
  }

  const tx = t(draft.language);

  const setTheme = (theme: ThemeName) => setDraft((prev) => ({ ...prev, theme }));
  const patchDraft = (patch: Partial<AppSettings>) => setDraft((prev) => ({ ...prev, ...patch }));

  const onSave = async () => {
    await applySettings(draft);
    router.back();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}> 
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={palette.primary} />
          <Text style={[styles.backText, { color: palette.primary }]}>{tx.back}</Text>
        </Pressable>

        <Text style={[styles.title, { color: palette.text }]}>{tx.settings}</Text>

        <View style={[styles.card, { backgroundColor: palette.card }]}> 
          <Row label={tx.language}>
            <View style={styles.inline}>
              <Chip active={draft.language === 'fr'} label={tx.french} onPress={() => patchDraft({ language: 'fr' })} />
              <Chip active={draft.language === 'en'} label={tx.english} onPress={() => patchDraft({ language: 'en' })} />
            </View>
          </Row>

          <Row label={tx.defaultMode}>
            <View style={styles.inline}>
              <Chip active={draft.defaultMode === 'manual'} label={tx.manual} onPress={() => patchDraft({ defaultMode: 'manual' })} />
              <Chip active={draft.defaultMode === 'auto'} label={tx.auto} onPress={() => patchDraft({ defaultMode: 'auto' })} />
            </View>
          </Row>

          <Row label={tx.autoInterval}>
            <View style={styles.inline}>
              {[3, 5, 10].map((value) => (
                <Chip
                  key={value}
                  active={draft.autoInterval === value}
                  label={`${value}s`}
                  onPress={() => patchDraft({ autoInterval: value as AppSettings['autoInterval'] })}
                />
              ))}
            </View>
          </Row>

          <Row label={tx.voice}>
            <Switch value={draft.voiceEnabled} onValueChange={(voiceEnabled) => patchDraft({ voiceEnabled })} />
          </Row>

          <Row label={tx.vibration}>
            <Switch value={draft.vibrationEnabled} onValueChange={(vibrationEnabled) => patchDraft({ vibrationEnabled })} />
          </Row>

          <Row label={tx.soundFx}>
            <Switch value={draft.soundEnabled} onValueChange={(soundEnabled) => patchDraft({ soundEnabled })} />
          </Row>

          <Row label={tx.darkMode}>
            <Switch value={draft.darkMode} onValueChange={(darkMode) => patchDraft({ darkMode })} />
          </Row>

          <Row label={tx.theme}>
            <View style={styles.inline}>
              <Chip active={draft.theme === 'emerald'} label="Emerald" onPress={() => setTheme('emerald')} />
              <Chip active={draft.theme === 'royal'} label="Royal" onPress={() => setTheme('royal')} />
              <Chip active={draft.theme === 'sunset'} label="Sunset" onPress={() => setTheme('sunset')} />
              <Chip active={draft.theme === 'sky'} label="Sky" onPress={() => setTheme('sky')} />
              <Chip active={draft.theme === 'sand'} label="Sand" onPress={() => setTheme('sand')} />
            </View>
          </Row>
        </View>

        <Pressable onPress={() => onSave().catch(() => undefined)} style={[styles.saveBtn, { backgroundColor: palette.primary }]}> 
          <Text style={styles.saveText}>{tx.save}</Text>
        </Pressable>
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
    paddingBottom: 24,
  },
  backBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
  saveBtn: {
    minHeight: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
