import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function TodoList() {
  const router = useRouter();
  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if(input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  };

  const removeTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>

      <TextInput
        placeholder="Enter task"
        placeholderTextColor="#aaa"
        value={input}
        onChangeText={setInput}
        style={styles.input}
      />
      <Button title="Add" onPress={addTask} color="#4ade80" />

      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.taskContainer}>
            <Text style={styles.task}>{item}</Text>
            <Button title="Remove" onPress={() => removeTask(index)} color="#f87171" />
          </View>
        )}
      />

      <View style={{ marginTop: 20 }}>
        <Button title="Back" onPress={() => router.back()} color="#3b82f6" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#1e1e1e' },
  title: { fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20 },
  input: { borderWidth:1, borderColor:'#555', padding:10, marginBottom:10, color:'#fff', borderRadius:8 },
  taskContainer: { flexDirection:'row', alignItems:'center', marginVertical:5 },
  task: { flex:1, color:'#fff' },
});
