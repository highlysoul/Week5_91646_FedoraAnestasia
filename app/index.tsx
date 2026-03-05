import { Link, Stack } from "expo-router";
import { View } from "react-native";
import styles from "./AppStyles";

export default function App() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          title: "Welcome!", 
          headerTitleAlign: "left", 
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
      }} />

      <View style={styles.indexContainer}>
        <Link href="/home" style={styles.link}>
          Go to Navigation List
        </Link>
      </View>
    </>
  );
}

