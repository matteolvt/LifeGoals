import React, { createContext, useState } from 'react';

export const GoalsContext = createContext();

export const GoalsProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);

  const addGoal = (text) => {
    setGoals((currentGoals) => [
      ...currentGoals,
      { id: Math.random().toString(), text: text, status: 'IN_PROGRESS' },
    ]);
  };

  const deleteGoal = (id) => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== id));
  };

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
    <GoalsContext.Provider
      value={{
        goals,
        addGoal,
        deleteGoal,
        cycleGoalStatus,
        editGoalText,
      }}
    >
      {children}
    </GoalsContext.Provider>
  );
};