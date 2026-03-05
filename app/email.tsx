import { Link, Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./AppStyles";
import userData from "./data.json";

export default function email() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Email",
          headerTitleAlign: "left",
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
        }}
      />

      <View style={styles.indexContainer}>
        <Text style={styles.boldText}>Email List Page</Text>

        {userData.map((user, index) => (
          <View key={index} style={styles.card}>
            <Text style={{ color: "#519A66" }}>{user.email}</Text>
          </View>
        ))}

        <Link href="/home" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Go to Home Screen</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </>
  );
}