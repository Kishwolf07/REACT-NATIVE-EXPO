import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from 'react-native';

interface User { id: number; name: string; email: string; }

export default function UsersScreen() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if(!res.ok) throw new Error('Network error');
        const data: User[] = await res.json();
        setUsers(data);
      } catch {
        setError('Failed to fetch users');
      } finally { setLoading(false); }
    };
    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fetch Users</Text>

      {loading && <ActivityIndicator size="large" color="#4ade80" />}
      {error !== '' && <Text style={{color:'red', marginBottom:10}}>{error}</Text>}

      {!loading && !error && (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => (
            <View style={styles.userItem}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userEmail}>{item.email}</Text>
            </View>
          )}
        />
      )}

      <View style={{ marginTop:20 }}>
        <Button title="Back" onPress={() => router.back()} color="#3b82f6" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#1e1e1e' },
  title: { fontSize:24, fontWeight:'bold', color:'#fff', marginBottom:20, textAlign:'center' },
  userItem: { padding:10, backgroundColor:'#2c2c2c', borderRadius:8, marginVertical:5 },
  userName: { color:'#fff', fontSize:16, fontWeight:'600' },
  userEmail: { color:'#aaa', fontSize:14 },
});
