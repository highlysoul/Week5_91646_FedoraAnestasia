import { Link, Stack } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./AppStyles";

export default function home() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "Home",
          headerTitleAlign: "left",
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
        }}
      />

      <View style={styles.indexContainer}>
        <Text style={styles.boldText}>Navigation List</Text>

        <Link href="/email" push asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Go to Email Screen</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/userList" push asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Go to User List Screen</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </>
  );
}