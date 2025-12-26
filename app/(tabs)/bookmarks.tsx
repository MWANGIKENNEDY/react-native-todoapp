import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { useUser } from '../../contexts/UserContext';

export default function BookmarksScreen() {
  const { todos } = useUser();
  
  // Filter only bookmarked todos
  const bookmarkedTodos = todos.filter(todo => todo.bookmarked);

  const renderBookmarkedTodo = ({ item }: { item: any }) => (
    <View style={styles.todoItem}>
      <View style={styles.todoContent}>
        <View style={styles.todoLeft}>
          <Ionicons 
            name={item.completed ? 'checkmark-circle' : 'ellipse-outline'} 
            size={24} 
            color={item.completed ? '#4CAF50' : '#ccc'} 
          />
          <Text style={[
            styles.todoText, 
            item.completed && styles.completedText
          ]}>
            {item.text}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <Ionicons name="bookmark" size={20} color="#FF9500" />
          {item.completed && (
            <Text style={styles.completedLabel}>Completed</Text>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
          {bookmarkedTodos.length} Bookmarked Task{bookmarkedTodos.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Bookmarked Todos List */}
      <FlatList
        data={bookmarkedTodos}
        renderItem={renderBookmarkedTodo}
        keyExtractor={item => item.id.toString()}
        style={styles.todoList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="bookmark-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No bookmarked tasks</Text>
            <Text style={styles.emptySubtext}>
              Bookmark important tasks from the Home screen
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  todoList: {
    flex: 1,
    paddingTop: 10,
  },
  todoItem: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 5,
    borderRadius: 8,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
  },
  todoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  todoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  todoText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedLabel: {
    fontSize: 12,
    color: '#4CAF50',
    marginLeft: 8,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 20,
    color: '#999',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#ccc',
    marginTop: 5,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});