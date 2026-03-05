import { Link, Stack } from "expo-router";
import { ScrollView, TouchableOpacity } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function App() {
  return (
    <>
      <Stack.Screen 
        options={{ 
          title: "User List", 
          headerTitleAlign: "left", 
          headerStyle: {
            backgroundColor: "#84B179",
          },
          headerTintColor: "#fff",
     }} />

      <ScrollView contentContainerStyle={styles.container}>
        {userData.map((user, index) => (
          <Card key={index} style={styles.card}>
            
            <Link
              href={{
                pathname: "/profile",
                params: { userName: user.name }
              }}
              asChild
            >
              <TouchableOpacity>

                <Card.Content style={styles.cardContent}>
                  <Avatar.Image
                    size={70}
                    source={{ uri: user.photo_url }}
                  />

                  <Card.Content>
                    <Text style={styles.boldText}>
                      {user.name}
                    </Text>
                    <Text style={{ color: "#519A66" }}>
                      {user.email}
                    </Text>
                  </Card.Content>

                </Card.Content>

              </TouchableOpacity>
            </Link>

          </Card>
        ))}
      </ScrollView>
    </>
  );
}