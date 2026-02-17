import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function MessageDetail() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Message Detail 📩
      </Text>

      <Text style={styles.text}>
        Opened from a local notification tap!
      </Text>

      <Text style={styles.id}>
        Message ID: {id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  text: {
    marginTop: 12,
    fontSize: 16,
  },
  id: {
    marginTop: 20,
    fontSize: 18,
    color: "blue",
  },
});
