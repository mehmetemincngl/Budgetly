import { useThemeColor } from '@/hooks/use-theme-color';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { db } from '../db/database';

type Expense = {
  id: number;
  amount: number;
  category: string;
  note: string;
  date: string;
};

export default function HomeScreen({ navigation }: any) {
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const [expenses, setExpenses] = useState<Expense[]>([]);

  const loadExpenses = async () => {
    try {
      const database = await db;
      const result = await database.getAllAsync<Expense>(
        'SELECT * FROM expenses ORDER BY date DESC'
      );
      setExpenses(result);
    } catch (e) {
      console.log('LİSTELEME HATASI:', e);
    }
  };

  const deleteExpense = (id: number) => {
    Alert.alert('Sil', 'Bu harcamayı silmek istiyor musun?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          const database = await db;
          await database.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
          loadExpenses();
        },
      },
    ]);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Harcamalar</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('EditExpense', { expense: item })
            }
            onLongPress={() => deleteExpense(item.id)}
            style={styles.item}
          >
            <Text style={styles.amount}>{item.amount} ₺</Text>
            <Text style={styles.text}>{item.category}</Text>
            {item.note ? <Text style={styles.text}>{item.note}</Text> : null}
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.text}>Henüz harcama yok</Text>
        }
      />
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 16,
    },
    title: {
      fontSize: 22,
      textAlign: 'center',
      marginBottom: 10,
      color: colors.text,
    },
    item: {
      backgroundColor: colors.card,
      padding: 12,
      borderRadius: 10,
      marginBottom: 10,
    },
    amount: {
      fontWeight: 'bold',
      fontSize: 16,
      color: colors.primary,
    },
    text: {
      color: colors.text,
    },
  });
