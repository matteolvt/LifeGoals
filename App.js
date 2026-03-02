import React, { useState, useContext } from 'react';
import { StyleSheet, View, FlatList, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import { GoalsProvider, GoalsContext } from './context/GoalContext';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';

const MainScreen = () => {
  const { goals } = useContext(GoalsContext);

  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredGoals = goals.filter((goal) => {
    if (activeFilter === 'ALL') {
      return true;
    }
    if (activeFilter === 'IN_PROGRESS') {
      return goal.status === 'IN_PROGRESS';
    }
    if (activeFilter === 'COMPLETED') {
      return goal.status === 'COMPLETED';
    }
    if (activeFilter === 'ABANDONED') {
      return goal.status === 'ABANDONED';
    }
    return false;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes LifeGoals 🎯</Text>
      
      <GoalInput />

      <View style={styles.filterContainer}>
        <TouchableOpacity 
          style={[styles.filterBtn, activeFilter === 'ALL' && styles.filterBtnActive]} 
          onPress={() => setActiveFilter('ALL')}
        >
          <Text style={[styles.filterText, activeFilter === 'ALL' && styles.filterTextActive]}>Tous</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterBtn, activeFilter === 'IN_PROGRESS' && styles.filterBtnActive]} 
          onPress={() => setActiveFilter('IN_PROGRESS')}
        >
          <Text style={[styles.filterText, activeFilter === 'IN_PROGRESS' && styles.filterTextActive]}>En cours</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterBtn, activeFilter === 'COMPLETED' && styles.filterBtnActive]} 
          onPress={() => setActiveFilter('COMPLETED')}
        >
          <Text style={[styles.filterText, activeFilter === 'COMPLETED' && styles.filterTextActive]}>Terminés</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterBtn, activeFilter === 'ABANDONED' && styles.filterBtnActive]} 
          onPress={() => setActiveFilter('ABANDONED')}
        >
          <Text style={[styles.filterText, activeFilter === 'ABANDONED' && styles.filterTextActive]}>Abandonnés</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.listContainer}>
        <FlatList
          data={filteredGoals} 
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <GoalItem item={item} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Aucun objectif dans cette catégorie.</Text>
          }
        />
      </View>
    </View>
  );
};

export default function App() {
  return (
    <GoalsProvider>
      <SafeAreaView style={styles.safeArea}>
        <MainScreen />
      </SafeAreaView>
    </GoalsProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  listContainer: { flex: 1 },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 20, fontStyle: 'italic' },
  
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  filterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterBtnActive: {
    backgroundColor: '#2196F3',
  },
  filterText: {
    color: '#666',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  }
});