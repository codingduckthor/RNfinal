import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const PlanContext = createContext();

export const PlanProvider = ({ children }) => {
  const [plan, setPlan] = useState({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: [],
  });

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem("plan");
      if (saved) setPlan(JSON.parse(saved));
    })();
  }, []);

  const savePlan = async (updatedPlan) => {
    setPlan(updatedPlan);
    await AsyncStorage.setItem("plan", JSON.stringify(updatedPlan));
  };

  const addToDay = (day, exercise) => {
    const updated = { ...plan, [day]: [...plan[day], exercise] };
    savePlan(updated);
  };

  const removeFromDay = (day, name) => {
    const updated = {
      ...plan,
      [day]: plan[day].filter((ex) => ex.name !== name),
    };
    savePlan(updated);
  };

  return (
    <PlanContext.Provider value={{ plan, addToDay, removeFromDay }}>
      {children}
    </PlanContext.Provider>
  );
};
