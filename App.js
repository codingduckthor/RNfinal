import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PlanProvider } from "./context/PlanContext";

import HomeScreen from "./screens/HomeScreen";
import WorkoutPlanScreen from "./screens/WorkoutPlanScreen";
import ExerciseDetails from "./components/ExerciseDetails";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PlanProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ExerciseDetails" component={ExerciseDetails} />
          <Stack.Screen name="Workout Plan" component={WorkoutPlanScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PlanProvider>
  );
}
