import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function CounterZustandScreen() {
  const router = useRouter();
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter (Zustand-free)</Text>
      <Text style={styles.count}>{count}</Text>

      <View style={styles.buttons}>
        <Button title="+" onPress={() => setCount(count + 1)} color="#4ade80" />
        <Button title="-" onPress={() => setCount(count - 1)} color="#f87171" />
      </View>

      <View style={{ marginTop:20 }}>
        <Button title="Back" onPress={() => router.back()} color="#3b82f6" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#1e1e1e', padding:20 },
  title: { fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20 },
  count: { fontSize:48, color:'#fff', marginBottom:20 },
  buttons: { flexDirection:'row', width:'40%', justifyContent:'space-between' },
});
