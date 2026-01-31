import { useThemeColors } from '@/hooks/use-theme-color';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../constants/categories';

type Props = {
  value: string;
  onChange: (category: string) => void;
};

export default function CategorySelector({ value, onChange }: Props) {
  const colors = useThemeColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {categories.map((cat) => {
        const selected = value === cat;

        return (
          <Pressable
            key={cat}
            onPress={() => onChange(cat)}
            style={[
              styles.button,
              selected && styles.selectedButton,
            ]}
          >
            <Text
              style={[
                styles.text,
                selected && styles.selectedText,
              ]}
            >
              {cat}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 10,
      marginBottom: 16,
    },
    button: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: 20,
      backgroundColor: colors.card,
    },
    selectedButton: {
      backgroundColor: colors.primary,
    },
    text: {
      color: colors.text,
      fontWeight: '500',
    },
    selectedText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });
