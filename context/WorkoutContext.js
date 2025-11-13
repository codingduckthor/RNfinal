import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const WorkoutContext = createContext();

export const WorkoutProvider = ({ children }) => {
  const [workouts, setWorkouts] = useState([]);

  // Загрузка из AsyncStorage
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("workouts");
      if (saved) setWorkouts(JSON.parse(saved));
    })();
  }, []);

  const saveWorkouts = async (newWorkouts) => {
    setWorkouts(newWorkouts);
    await AsyncStorage.setItem("workouts", JSON.stringify(newWorkouts));
  };

  const addWorkout = (workout) => {
    const newList = [...workouts, { id: Date.now().toString(), ...workout }];
    saveWorkouts(newList);
  };

  const updateWorkout = (id, updated) => {
    const newList = workouts.map((w) => (w.id === id ? updated : w));
    saveWorkouts(newList);
  };

  const deleteWorkout = (id) => {
    const newList = workouts.filter((w) => w.id !== id);
    saveWorkouts(newList);
  };

  return (
    <WorkoutContext.Provider
      value={{ workouts, addWorkout, updateWorkout, deleteWorkout }}
    >
      {children}
    </WorkoutContext.Provider>
  );
};
