import * as Notifications from "expo-notifications";
import { router } from "expo-router";

/**
 * Näytetään notification myös foregroundissa
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

/**
 * Lähetetään LOCAL notification (Expo Go compatible)
 */
export async function sendLocalNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Uusi viesti 💬",
      body: "Avaa viesti ID 42",
      data: {
        screen: "message",
        id: "42",
      },
    },
    trigger: null, // heti
  });
}

/**
 * Listener: kun user klikkaa notificationia → deep link
 */
export function setupNotificationListener() {
  return Notifications.addNotificationResponseReceivedListener(
    (response) => {
      const data =
        response.notification.request.content.data;

      console.log("Notification tapped:", data);

      if (data?.screen === "message") {
        router.push(`/messages/${data.id}`);
      }
    }
  );
}
