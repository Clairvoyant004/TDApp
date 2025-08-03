import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? darkStyles : lightStyles;

  useEffect(() => {
    loadEntries();
  }, []);

  useEffect(() => {
    saveEntries();
  }, [entries]);

  const saveEntries = async () => {
    try {
      await AsyncStorage.setItem('journal', JSON.stringify(entries));
    } catch (e) {
      Alert.alert('Error', 'Failed to save entries.');
    }
  };

  const loadEntries = async () => {
    try {
      const stored = await AsyncStorage.getItem('journal');
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to load entries.');
    }
  };

  const addEntry = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert('Missing info', 'Please enter both a title and body.');
      return;
    }
    const newEntry = {
      id: Date.now().toString(),
      title,
      body,
      date: new Date().toLocaleString(),
    };
    setEntries([newEntry, ...entries]);
    setTitle('');
    setBody('');
  };

  const deleteEntry = (id) => {
    Alert.alert('Delete Entry', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Delete', onPress: () => setEntries(entries.filter(e => e.id !== id)) },
    ]);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={theme.entry}
      onLongPress={() => deleteEntry(item.id)}
    >
      <Text style={theme.entryTitle}>{item.title}</Text>
      <Text style={theme.entryDate}>{item.date}</Text>
      <Text style={theme.entryBody}>{item.body}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={theme.container}>
      <TouchableOpacity
        onPress={() => setDarkMode(!darkMode)}
        style={theme.toggle}
      >
        <Text style={{ color: theme.text.color }}>
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </Text>
      </TouchableOpacity>

      <Text style={theme.header}>My Journal</Text>

      <ScrollView keyboardShouldPersistTaps="handled">
        <TextInput
          style={theme.input}
          placeholder="Title"
          placeholderTextColor={theme.placeholder.color}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[theme.input, { height: 100 }]}
          placeholder="Write your thoughts..."
          placeholderTextColor={theme.placeholder.color}
          multiline
          value={body}
          onChangeText={setBody}
        />
        <TouchableOpacity style={theme.button} onPress={addEntry}>
          <Text style={theme.buttonText}>Add Entry</Text>
        </TouchableOpacity>
      </ScrollView>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const baseStyles = {
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  entry: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  entryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  entryDate: {
    fontSize: 12,
    marginBottom: 5,
  },
  entryBody: {
    fontSize: 14,
  },
  toggle: {
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
};

const lightStyles = StyleSheet.create({
  ...baseStyles,
  container: { ...baseStyles.container, backgroundColor: '#fff' },
  input: { ...baseStyles.input, borderColor: '#ccc', color: '#000' },
  entry: { ...baseStyles.entry, backgroundColor: '#f1f1f1' },
  entryTitle: { ...baseStyles.entryTitle, color: '#000' },
  entryDate: { ...baseStyles.entryDate, color: '#666' },
  entryBody: { ...baseStyles.entryBody, color: '#333' },
  text: { color: '#000' },
  placeholder: { color: '#999' },
});

const darkStyles = StyleSheet.create({
  ...baseStyles,
  container: { ...baseStyles.container, backgroundColor: '#121212' },
  input: { ...baseStyles.input, borderColor: '#555', color: '#fff' },
  entry: { ...baseStyles.entry, backgroundColor: '#1e1e1e' },
  entryTitle: { ...baseStyles.entryTitle, color: '#fff' },
  entryDate: { ...baseStyles.entryDate, color: '#bbb' },
  entryBody: { ...baseStyles.entryBody, color: '#ccc' },
  text: { color: '#fff' },
  placeholder: { color: '#888' },
});
