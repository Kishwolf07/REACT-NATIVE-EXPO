import { useRouter } from 'expo-router';
import React, { useReducer } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

function reducer(state: number, action: string) {
  switch(action) {
    case 'increment': return state + 1;
    case 'decrement': return state - 1;
    default: return state;
  }
}

export default function CounterUseReducer() {
  const router = useRouter();
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter (useReducer)</Text>
      <Text style={styles.count}>{count}</Text>

      <View style={styles.buttons}>
        <Button title="+" onPress={() => dispatch('increment')} color="#4ade80" />
        <Button title="-" onPress={() => dispatch('decrement')} color="#f87171" />
      </View>

      <View style={{ marginTop: 20 }}>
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
