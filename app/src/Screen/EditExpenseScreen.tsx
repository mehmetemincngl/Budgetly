import CategorySelector from '@/components/CatagorySelector';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { db } from '../db/database';

export default function EditExpenseScreen({ route, navigation }: any) {
  const { expense } = route.params;

  const [amount, setAmount] = useState(String(expense.amount));
  const [category, setCategory] = useState(expense.category);
  const [note, setNote] = useState(expense.note || '');

  const updateExpense = async () => {
    if (!amount || !category) {
      Alert.alert('Hata', 'Tutar ve kategori zorunlu');
      return;
    }

    try {
      const database = await db;
      await database.runAsync(
        `UPDATE expenses 
         SET amount = ?, category = ?, note = ?
         WHERE id = ?`,
        [
          Number(amount),
          category,
          note,
          expense.id,
        ]
      );

      Alert.alert('Başarılı', 'Harcama güncellendi');
      navigation.goBack();
    } catch (e) {
      console.log('GÜNCELLEME HATASI:', e);
      Alert.alert('Hata', 'Güncelleme başarısız');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Harcama Düzenle</Text>

      <TextInput
        style={styles.input}
        value={amount}
        keyboardType="numeric"
        onChangeText={setAmount}
      />

      <CategorySelector
        value={category}
        onChange={setCategory}
      />


      <TextInput
        style={styles.input}
        value={note}
        onChangeText={setNote}
      />

      <Button title="Güncelle" onPress={updateExpense} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
});
