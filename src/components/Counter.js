import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Counter({ count, setCount, theme, toggleTheme }) {
  const styles = getStyles(theme);

  const handleIncrement = () => {
    if (count >= 10) {
      Alert.alert('Límite alcanzado', 'No podés superar 10');
      return;
    }
    setCount(c => c + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Contador</Text>
        <Text style={styles.counterText}>{count}</Text>

        <View style={styles.row}>
          <Pressable style={[styles.button, styles.increment]} onPress={handleIncrement}>
            <Text style={styles.buttonText}>+1</Text>
          </Pressable>

          <Pressable style={[styles.button, styles.reset]} onPress={() => setCount(0)}>
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>
        </View>

        <Pressable style={styles.toggle} onPress={toggleTheme}>
          <Text style={styles.toggleText}>Cambiar tema</Text>
        </Pressable>
      </View>
    </View>
  );
}

const getStyles = (theme) => {
  const isDark = theme === 'dark';
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#0F172A' : '#F5F9FF',
      padding: 20,
    },
    card: {
      width: '90%',
      borderRadius: 20,
      padding: 30,
      alignItems: 'center',
      backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 5,
    },
    title: {
      fontSize: 22,
      fontWeight: '600',
      color: isDark ? '#E2E8F0' : '#111827',
      marginBottom: 15,
    },
    counterText: {
      fontSize: 80,
      fontWeight: '700',
      color: isDark ? '#60A5FA' : '#2563EB',
      marginVertical: 10,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginTop: 10,
    },
    button: {
      flex: 1,
      marginHorizontal: 8,
      paddingVertical: 14,
      borderRadius: 12,
      alignItems: 'center',
    },
    increment: {
      backgroundColor: '#2563EB',
    },
    reset: {
      backgroundColor: '#64748B',
    },
    buttonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
    toggle: {
      marginTop: 20,
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: isDark ? '#94A3B8' : '#CBD5E1',
    },
    toggleText: {
      color: isDark ? '#E2E8F0' : '#1E293B',
      fontSize: 14,
    },
  });
};
