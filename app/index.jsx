import { useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

import {
  sendLocalNotification,
  setupNotificationListener,
} from "../src/notifications";

export default function HomeScreen() {
  useEffect(() => {
    const sub = setupNotificationListener();
    return () => sub.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Expo Go Local Notification Demo 🚀
      </Text>

      <Text style={styles.text}>
        Tämä toimii ilman dev buildia.
      </Text>

      <Button
        title="Send Local Notification"
        onPress={sendLocalNotification}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  text: {
    fontSize: 16,
    color: "gray",
  },
});
