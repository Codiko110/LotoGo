import { StyleSheet, Text, View } from 'react-native';

import { AppLanguage, t } from '@/utils/i18n';
import { AppPalette } from '@/utils/theme';

type Props = {
  drawnNumbers: number[];
  currentNumber: number | null;
  palette: AppPalette;
  language: AppLanguage;
};

export function NumberGrid({ drawnNumbers, currentNumber, palette, language }: Props) {
  const drawnSet = new Set(drawnNumbers);
  const tx = t(language);

  return (
    <View style={[styles.wrapper, { backgroundColor: palette.card }]}> 
      <Text style={[styles.title, { color: palette.text }]}>{tx.gridTitle}</Text>
      <View style={styles.grid}>
        {Array.from({ length: 90 }, (_, idx) => idx + 1).map((value) => {
          const isDrawn = drawnSet.has(value);
          const isCurrent = currentNumber === value;

          return (
            <View
              key={value}
              style={[
                styles.cell,
                {
                  backgroundColor: isCurrent
                    ? palette.lastNumber
                    : isDrawn
                      ? palette.danger
                      : palette.gridIdle,
                },
              ]}
            >
              <Text style={[styles.cellText, { color: isDrawn || isCurrent ? '#FFF' : palette.text }]}>{value}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    padding: 12,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'space-between',
  },
  cell: {
    width: '10.4%',
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
