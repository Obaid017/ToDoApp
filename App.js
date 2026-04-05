import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  Keyboard 
} from 'react-native';

export default function App() {
  // 1. State for the text user is currently typing
  const [task, setTask] = useState('');
  
  // 2. State for the list of all tasks (an array)
  const [taskList, setTaskList] = useState([]);

  // Function to add a task
  const handleAddTask = () => {
    if (task.trim().length > 0) {
      // Add the new task to the existing list
      setTaskList([...taskList, { id: Date.now().toString(), value: task }]);
      setTask(''); // Clear the input box
      Keyboard.dismiss(); // Hide the phone keyboard
    }
  };

  // Function to delete a task
  const deleteTask = (id) => {
    // Keep only the tasks that DON'T match the ID we want to delete
    setTaskList(taskList.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>

      {/* Input Area */}
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={'Write a task...'}
          value={task}
          onChangeText={text => setTask(text)}
        />
        <TouchableOpacity onPress={handleAddTask}>
          <View style={styles.addBtn}>
            <Text style={styles.addText}>+</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* List of Tasks */}
      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.value}</Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 10,
    borderColor: '#C0C0C0',
    borderWidth: 1,
    width: '80%',
  },
  addBtn: {
    width: 50,
    height: 50,
    backgroundColor: '#2196F3',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: {
    color: 'white',
    fontSize: 30,
  },
  item: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
    maxWidth: '80%',
  },
  deleteText: {
    color: '#FF5252',
    fontWeight: 'bold',
  },
});