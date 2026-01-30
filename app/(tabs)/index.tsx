import { Link } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const exercises = [
    { name: 'Todo List', emoji: '📝', path: '/Screens/TodoList', desc: 'useState' },
    { name: 'Counter (useReducer)', emoji: '🔢', path: '/Screens/CounterUseReducer', desc: 'useReducer' },
    { name: 'Theme Toggler', emoji: '🌗', path: '/Screens/ThemeToggler', desc: 'Context API' },
    { name: 'Counter', emoji: '📊', path: '/Screens/CounterRedux', desc: 'useState instead of Redux' },
    { name: 'Fetch Users', emoji: '👤', path: '/Screens/UsersReactQuery', desc: 'useEffect' },
    { name: 'Counter', emoji: '⚡', path: '/Screens/CounterZustand', desc: 'useState instead of Zustand' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>State Management Exercises</Text>
      <Text style={styles.subtitle}>Tap any card to open the exercise</Text>

      <View style={styles.grid}>
        {exercises.map((ex, index) => (
          <Link key={index} href={ex.path} asChild>
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardEmoji}>{ex.emoji}</Text>
              <Text style={styles.cardTitle}>{ex.name}</Text>
              <Text style={styles.cardDesc}>{ex.desc}</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#1D3D47',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
    textAlign: 'center',
  },
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    width: '48%',
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
  cardEmoji: { fontSize: 32, marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 4, textAlign: 'center', color:'#1D3D47' },
  cardDesc: { fontSize: 14, color: '#888', textAlign: 'center' },
});
