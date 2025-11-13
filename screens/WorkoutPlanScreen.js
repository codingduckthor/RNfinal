import React, { useContext } from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { PlanContext } from "../context/PlanContext";

export default function WorkoutPlanScreen() {
  const { plan, removeFromDay } = useContext(PlanContext);

  const days = Object.keys(plan);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Weekly Plan</Text>

      <FlatList
        data={days}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View style={styles.dayBlock}>
            <Text style={styles.dayTitle}>{item}</Text>
            {plan[item].length === 0 ? (
              <Text style={styles.empty}>No exercises</Text>
            ) : (
              plan[item].map((ex, index) => (
                <View key={index} style={styles.exerciseItem}>
                  <Text>{ex.name}</Text>
                  <Button
                    title="Remove"
                    color="red"
                    onPress={() => removeFromDay(item, ex.name)}
                  />
                </View>
              ))
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  dayBlock: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
  },
  dayTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  empty: { color: "gray" },
  exerciseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
});
