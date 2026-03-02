import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';

// Fonction utilitaire pour gérer l'affichage dynamique selon le statut
const getStatusDisplay = (status) => {
  switch(status) {
    case 'COMPLETED': 
      return { icon: '✅', style: styles.completedText };
    case 'ABANDONED': 
      return { icon: '🛑', style: styles.abandonedText };
    case 'IN_PROGRESS':
    default: 
      return { icon: '⏳', style: styles.inProgressText };
  }
};

export default function GoalItem({ item, onDelete, onCycleStatus, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);

  const handleSaveEdit = () => {
    if (editText.trim().length === 0) return;
    onEdit(item.id, editText);
    setIsEditing(false);
  };

  // La fameuse confirmation avant de supprimer
  const confirmDelete = () => {
    Alert.alert(
      "Supprimer l'objectif",
      `Es-tu sûr de vouloir effacer "${item.text}" ?`,
      [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: () => onDelete(item.id) }
      ]
    );
  };

  const statusDisplay = getStatusDisplay(item.status);

  return (
    <View style={styles.goalItem}>
      {isEditing ? (
        <TextInput
          style={styles.editInput}
          value={editText}
          onChangeText={setEditText}
          autoFocus
        />
      ) : (
        // Au clic sur le texte, on passe au statut suivant
        <TouchableOpacity style={styles.textContainer} onPress={() => onCycleStatus(item.id)}>
          <Text style={[styles.goalText, statusDisplay.style]}>
            {statusDisplay.icon} {item.text}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.actions}>
        {isEditing ? (
          <Button title="Ok" onPress={handleSaveEdit} color="#2196F3" />
        ) : (
          <Button title="✏️" onPress={() => setIsEditing(true)} />
        )}
        {/* On appelle confirmDelete au lieu de onDelete directement */}
        <Button title="❌" color="#f44336" onPress={confirmDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    elevation: 2,
  },
  textContainer: { flex: 1 },
  goalText: { fontSize: 16 },
  inProgressText: { color: '#333' },
  completedText: { textDecorationLine: 'line-through', color: '#4CAF50' },
  abandonedText: { textDecorationLine: 'line-through', color: '#F44336' },
  editInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#2196F3',
    marginRight: 10,
    fontSize: 16,
    padding: 0,
  },
  actions: { flexDirection: 'row', gap: 10 },
});