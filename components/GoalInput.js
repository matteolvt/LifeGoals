import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function GoalInput({ onAddGoal }) {
  const [enteredText, setEnteredText] = useState('');

  const handleAddGoal = () => {
    if (enteredText.trim().length === 0) {
      Alert.alert("Erreur", "Ton objectif ne peut pas être vide !");
      return;
    }
    onAddGoal(enteredText);
    setEnteredText('');
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.textInput}
        placeholder="Quel est ton nouvel objectif ?"
        value={enteredText}
        onChangeText={setEnteredText}
      />
      <Button title="Ajouter" onPress={handleAddGoal} color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
    paddingBottom: 20,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    width: '70%',
    padding: 10,
    backgroundColor: '#fff',
  },
});