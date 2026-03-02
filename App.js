import React, { useContext } from 'react';
import { StyleSheet, View, FlatList, Text, SafeAreaView } from 'react-native';
import { GoalsProvider, GoalsContext } from './context/GoalContext';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';

const MainScreen = () => {
  const { goals } = useContext(GoalsContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LifeGoals</Text>
      
      <GoalInput />
      
      <View style={styles.listContainer}>
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <GoalItem item={item} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Aucun objectif pour le moment. À toi de jouer !</Text>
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
  emptyText: { textAlign: 'center', color: '#888', marginTop: 20, fontStyle: 'italic' }
});