import { Link } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome — Home</Text>

      <Pressable
        style={styles.button}
        onPress={() => {
          /* nothing, Link handles navigation */
        }}
      >
        <Link href="/profile" style={styles.linkText}>
          Go to Profile
        </Link>
      </Pressable>

      <Pressable style={styles.button}>
        <Link href="/login" style={styles.linkText}>
          Go to Login
        </Link>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: { fontSize: 22, marginBottom: 24 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: "#eee",
    marginBottom: 12,
  },
  linkText: { fontSize: 16 },
});
