import React, { useState } from 'react';
import { StyleSheet, View, FlatList, Text, SafeAreaView } from 'react-native';
import GoalInput from './components/GoalInput';
import GoalItem from './components/GoalItem';

export default function App() {
  const [goals, setGoals] = useState([]);

  // Créer un objectif avec le statut par défaut
  const addGoal = (text) => {
    setGoals((currentGoals) => [
      ...currentGoals,
      { id: Math.random().toString(), text: text, status: 'IN_PROGRESS' },
    ]);
  };

  const deleteGoal = (id) => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== id));
  };

  // Logique de cycle pour les 3 statuts
  const cycleGoalStatus = (id) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) => {
        if (goal.id !== id) return goal;
        
        let newStatus;
        if (goal.status === 'IN_PROGRESS') newStatus = 'COMPLETED';
        else if (goal.status === 'COMPLETED') newStatus = 'ABANDONED';
        else newStatus = 'IN_PROGRESS';
        
        return { ...goal, status: newStatus };
      })
    );
  };

  const editGoalText = (id, newText) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) =>
        goal.id === id ? { ...goal, text: newText } : goal
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Mes LifeGoals 🎯</Text>
        
        <GoalInput onAddGoal={addGoal} />
        
        <View style={styles.listContainer}>
          <FlatList
            data={goals}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <GoalItem
                item={item}
                onDelete={deleteGoal}
                onCycleStatus={cycleGoalStatus}
                onEdit={editGoalText}
              />
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>Afait ucun objectif pour le moment. À toi de jouer !</Text>}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  listContainer: { flex: 1 },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 20, fontStyle: 'italic' }
});