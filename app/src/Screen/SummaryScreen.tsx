import ExpenseChart from '@/components/ExpenseChart';
import { useThemeColors } from '@/hooks/use-theme-color';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { db } from '../db/database';

type Summary = {
  category: string;
  total: number;
};

export default function SummaryScreen() {
  const colors = useThemeColors();
  const styles = createStyles(colors);

  const [total, setTotal] = useState<number>(0);
  const [summary, setSummary] = useState<Summary[]>([]);

  const loadSummary = async () => {
    try {
      const database = await db;

      const totalResult = await database.getFirstAsync<{ total: number }>(`
        SELECT SUM(amount) as total
        FROM expenses
        WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
      `);

      setTotal(totalResult?.total ?? 0);

      const summaryResult = await database.getAllAsync<Summary>(`
        SELECT category, SUM(amount) as total
        FROM expenses
        WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
        GROUP BY category
      `);

      setSummary(summaryResult ?? []);
    } catch (e) {
      console.log('ÖZET HATASI:', e);
      setSummary([]);
      setTotal(0);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadSummary();
    }, [])
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Bu Ay</Text>

      <Text style={styles.total}>{total} ₺</Text>

      {summary.length > 0 && (
        <>
          <Text style={styles.title}>Kategori Dağılımı</Text>
          <ExpenseChart data={summary} />
        </>
      )}

      {summary.map((item) => (
        <View key={item.category} style={styles.row}>
          <Text style={styles.text}>{item.category}</Text>
          <Text style={styles.text}>{item.total} ₺</Text>
        </View>
      ))}

      {summary.length === 0 && (
        <Text style={[styles.text, { textAlign: 'center', marginTop: 40 }]}>
          Bu ay henüz harcama yok
        </Text>
      )}
    </ScrollView>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 20,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.text,
      marginBottom: 12,
    },
    total: {
      fontSize: 32,
      fontWeight: 'bold',
      textAlign: 'center',
      marginVertical: 24,
      color: colors.primary,
    },
    row: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 10,
      marginBottom: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    text: {
      color: colors.text,
    },
  });
