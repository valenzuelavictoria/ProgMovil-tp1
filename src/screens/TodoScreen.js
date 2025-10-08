import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';

const STORAGE_KEY = '@todos_v1';

export default function TodoScreen() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { loadTodos(); }, []);
  useEffect(() => { AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos)); }, [todos]);

  const loadTodos = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) setTodos(JSON.parse(raw));
  };

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos([{ id: Date.now().toString(), title: trimmed, completed: false }, ...todos]);
    setText('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filtered = todos.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.completed;
    return t.completed;
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Mis Tareas</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Escribí una tarea..."
          placeholderTextColor="#94A3B8"
          style={styles.input}
          onSubmitEditing={addTodo}
        />
        <Pressable onPress={addTodo} style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </Pressable>
      </View>

      <View style={styles.filters}>
        {['all', 'active', 'completed'].map(f => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
          >
            <Text style={filter === f ? styles.filterTextActive : styles.filterText}>
              {f === 'all' ? 'Todas' : f === 'active' ? 'Activas' : 'Completadas'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.counter}>
        Total: {todos.length} — Completadas: {todos.filter(t => t.completed).length}
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No hay tareas</Text>}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => toggleComplete(item.id)}
            onLongPress={() => removeTodo(item.id)}
            style={[styles.todoItem, item.completed && styles.completedTodo]}
          >
            <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}>
              {item.title}
            </Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F9FF', padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#1E293B', textAlign: 'center', marginBottom: 16 },
  inputRow: { flexDirection: 'row', marginBottom: 12 },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  addButtonText: { color: '#fff', fontSize: 24, fontWeight: '700' },
  filters: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  filterBtnActive: { backgroundColor: '#2563EB' },
  filterText: { color: '#1E293B', fontWeight: '500' },
  filterTextActive: { color: '#fff', fontWeight: '600' },
  counter: { textAlign: 'center', marginBottom: 8, color: '#475569' },
  todoItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  completedTodo: {
    backgroundColor: '#DBEAFE',
    borderColor: '#93C5FD',
  },
  todoText: { fontSize: 16, color: '#1E293B' },
  todoTextCompleted: { textDecorationLine: 'line-through', color: '#64748B' },
  empty: { textAlign: 'center', marginTop: 40, color: '#94A3B8' },
});
