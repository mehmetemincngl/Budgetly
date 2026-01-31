import { useThemeColor } from '@/hooks/use-theme-color';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  data: {
    category: string;
    total: number;
  }[];
};

export default function ExpenseChart({ data }: Props) {
  const colors = useThemeColor();

  if (!data || data.length === 0) {
    return (
      <Text style={{ color: colors.text, textAlign: 'center', marginVertical: 20 }}>
        Bu ay için veri yok
      </Text>
    );
  }

  const totalAmount = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <View style={styles.container}>
      {data.map((item) => {
        const percent = Math.round((item.total / totalAmount) * 100);

        return (
          <View key={item.category} style={styles.row}>
            <Text style={[styles.text, { color: colors.text }]}>
              {item.category}
            </Text>

            <View style={styles.barContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    width: `${percent}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            </View>

            <Text style={[styles.text, { color: colors.text }]}>
              {percent}%
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  barContainer: {
    flex: 1,
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 10,
  },
  text: {
    fontSize: 14,
    width: 80,
  },
});
