import { Link, Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { Avatar } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function Profile() {
  const { userName } = useLocalSearchParams<{ userName: string }>();

  const user = userData.find((u) => u.name === userName);

  if (!user) {
    return (
      <View style={styles.indexContainer}>
        <Text style={styles.boldText}>User not found</Text>
        <Link href="/" style={styles.link}>Go Back</Link>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Profile",
          headerTitleAlign: "left",
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
        }}
      />

      <View style={styles.profileContainer}>

        <Avatar.Image
          size={100}
          source={{ uri: user.photo_url }}
        />

        <Text style={styles.profileTitle}>
          {user.name}'s Profile
        </Text>

        <Text style={styles.profileEmail}>
          {user.email}
        </Text>

        <Link href="/home" style={styles.link}>
          Go to Home Screen
        </Link>

      </View>
    </>
  );
}