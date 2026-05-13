import { StyleSheet, Text, View } from 'react-native';

import { AppPalette } from '@/utils/theme';

type Props = {
  drawnNumbers: number[];
  currentNumber: number | null;
  palette: AppPalette;
};

export function NumberGrid({ drawnNumbers, currentNumber, palette }: Props) {
  const drawnSet = new Set(drawnNumbers);

  return (
    <View>
      <Text style={[styles.title, { color: palette.text }]}>Grille 1 a 90</Text>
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
    width: '10.2%',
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
