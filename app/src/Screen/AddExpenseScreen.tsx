import CategorySelector from '@/components/CatagorySelector';
import { useThemeColors } from '@/hooks/use-theme-color';
import { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { db } from '../db/database';

export default function AddExpenseScreen() {
  const colors = useThemeColors();
  const styles = createStyles(colors);

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('yemek');
  const [note, setNote] = useState('');

  const saveExpense = async () => {
    if (!amount || !category) {
      Alert.alert('Hata', 'Tutar ve kategori zorunlu');
      return;
    }

    try {
      const database = await db;

      await database.runAsync(
        `INSERT INTO expenses (amount, category, note, date)
         VALUES (?, ?, ?, ?);`,
        [Number(amount), category, note, new Date().toISOString()]
      );

      Alert.alert('Başarılı', 'Harcama kaydedildi');
      setAmount('');
      setCategory('yemek');
      setNote('');
    } catch (e) {
      console.log(e);
      Alert.alert('Hata', 'Kayıt başarısız');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Harcama Ekle</Text>

      <TextInput
        style={styles.input}
        placeholder="Tutar"
        placeholderTextColor={colors.muted}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <CategorySelector value={category} onChange={setCategory} />

      <TextInput
        style={styles.input}
        placeholder="Not"
        placeholderTextColor={colors.muted}
        value={note}
        onChangeText={setNote}
      />

      <Button title="Kaydet" onPress={saveExpense} color={colors.primary} />
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 20,
      justifyContent: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: 24,
      color: colors.text,
    },
    input: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 10,
      marginBottom: 12,
      fontSize: 16,
      color: colors.text,
    },
  });
