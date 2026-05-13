import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppPalette } from '@/utils/theme';

type Props = {
  history: number[];
  palette: AppPalette;
};

export function HistoryStrip({ history, palette }: Props) {
  return (
    <View>
      <Text style={[styles.title, { color: palette.text }]}>Historique</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.content}>
        {history.length === 0 && <Text style={{ color: palette.mutedText }}>Aucun numero tire</Text>}

        {history.map((value, index) => (
          <View
            key={`${value}-${index}`}
            style={[styles.item, { backgroundColor: index === 0 ? palette.lastNumber : palette.accent }]}
          >
            <Text style={styles.itemText}>{value}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  content: {
    gap: 10,
    paddingBottom: 8,
  },
  item: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 18,
  },
});
