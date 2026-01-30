import { useRouter } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

// Create Theme Context
const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

export default function ThemeTogglerScreen() {
  const router = useRouter();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeContent router={router} />
    </ThemeContext.Provider>
  );
}

function ThemeContent({ router }: { router: any }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const bgColor = theme === 'light' ? '#f5f5f5' : '#1e1e1e';
  const textColor = theme === 'light' ? '#1D3D47' : '#fff';

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.title, { color: textColor }]}>Theme Toggler</Text>
      <Text style={[styles.subtitle, { color: textColor }]}>Current Theme: {theme}</Text>
      <Button title="Toggle Theme" onPress={toggleTheme} color="#4ade80" />
      <View style={{ marginTop: 20 }}>
        <Button title="Back" onPress={() => router.back()} color="#3b82f6" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20 },
  subtitle: { fontSize:18, marginBottom:20 },
});
