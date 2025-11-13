import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
} from "react-native";

/** Нормализация: lower, убираем все не-алфавитно-цифровые символы, приводим множественные пробелы к одному */
const normalize = (s = "") =>
  s
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04FF\s]/g, " ") // латиница + кириллица + цифры, остальные -> пробел
    .replace(/\s+/g, " ")
    .trim();

export default function HomeScreen({ navigation }) {
  const [exercises, setExercises] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const response = await fetch(
          "https://exercisedb.p.rapidapi.com/exercises",
          {
            method: "GET",
            headers: {
              "X-RapidAPI-Key":
                "e26af41ff7msh16516ea1ceee570p179651jsn15bf596b9195",
              "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
            },
          }
        );

        const data = await response.json();

        // создаём поле searchable для каждого упражнения
        const processed = (data || []).map((e) => {
          const name = e.name ?? "";
          const target = e.target ?? "";
          const bodyPart = e.bodyPart ?? "";
          const equipment = e.equipment ?? "";

          const searchable = [
            name,
            target,
            bodyPart,
            equipment,
            // если есть доп.поля, можно добавить сюда
          ]
            .map((t) => normalize(t))
            .join(" ");

          return { ...e, searchable };
        });

        console.log("Loaded exercises:", processed.length);
        // опционально посмотреть первые 10 имён и searchable
        console.log(
          "Examples:",
          processed
            .slice(0, 10)
            .map((p) => ({ name: p.name, searchable: p.searchable }))
        );

        setExercises(processed);
        setFiltered(processed);
      } catch (error) {
        console.error("Ошибка при загрузке:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExercises();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate("Workout Plan")}>
          <Text
            style={{ color: "#007bff", fontWeight: "bold", marginRight: 10 }}
          >
            План
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const handleSearch = (text) => {
    setSearch(text);

    const q = normalize(text);
    if (!q) {
      setFiltered(exercises);
      return;
    }

    // ищем по подготовленному полю searchable
    const filteredList = exercises.filter((e) =>
      (e.searchable || "").includes(q)
    );
    console.log("Search:", text, "-> matches:", filteredList.length);
    setFiltered(filteredList);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6600" />
        <Text>Загрузка упражнений...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercises</Text>

      <TextInput
        style={styles.input}
        placeholder="Search exercise..."
        value={search}
        onChangeText={handleSearch}
        autoCorrect={false}
        autoCapitalize="none"
      />

      <FlatList
        data={filtered}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("ExerciseDetails", { exercise: item })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.bodyPart}>Body part: {item.bodyPart}</Text>
            <Text style={styles.target}>Target: {item.target}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  card: {
    marginBottom: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    padding: 15,
  },
  name: { fontSize: 18, fontWeight: "bold" },
  bodyPart: { fontSize: 14, color: "gray" },
  target: { fontSize: 14, color: "gray" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
