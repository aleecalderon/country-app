import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";

import DetailScreen from "../screens/DetailScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Lista de Países",
            headerStyle: {
              backgroundColor: "#04004e",
            },
            headerTintColor: "#fff",
          }}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: "Detalles",
            headerStyle: {
              backgroundColor: "#04004e",
            },
            headerTintColor: "#fff",
          }}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );
}