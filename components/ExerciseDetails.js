import React, { useContext, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  Alert,
} from "react-native";
import { PlanContext } from "../context/PlanContext";

export default function ExerciseDetails({ route }) {
  const { exercise } = route.params;
  const { addToDay } = useContext(PlanContext);
  const [selectedDay, setSelectedDay] = useState("Monday");

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleAdd = () => {
    addToDay(selectedDay, exercise);
    Alert.alert("✅ Added", `${exercise.name} added to ${selectedDay}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.info}>Body part: {exercise.bodyPart}</Text>
      <Text style={styles.info}>Target: {exercise.target}</Text>
      <Text style={styles.info}>Equipment: {exercise.equipment}</Text>

      <Text style={styles.subtitle}>Description:</Text>
      <Text style={styles.text}>{exercise.description}</Text>

      <Text style={styles.subtitle}>Add to plan:</Text>
      {days.map((d) => (
        <Button
          key={d}
          title={`Add to ${d}`}
          onPress={() => {
            setSelectedDay(d);
            handleAdd();
          }}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  info: { fontSize: 16, color: "gray" },
  subtitle: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  text: { fontSize: 16, marginTop: 5, lineHeight: 22 },
});
