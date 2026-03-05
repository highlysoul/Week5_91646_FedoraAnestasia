import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5BD",
    alignItems: "center",
    padding: 10,
  },

  indexContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8F5BD",
  },

  card: {
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    width: 340,
    marginTop: 20,
    marginBottom: 11,
    backgroundColor: "#C7EABB",
  },

  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 999,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "black",
  },

  boldText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#519A66",
  },

  link: {
    color: "#2196F3",
    fontSize: 16,
  },

  profileContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E8F5BD",
  },

  profileTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    color: "#519A66",
  },

  profileEmail: {
    color: "#519A66",
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#84B179",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginTop: 15,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  }
});

export default styles;