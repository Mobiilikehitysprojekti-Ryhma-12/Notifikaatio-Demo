# Expo Go Demo: Local Notifications + Deep Linking (SDK 53+)

Tämä demo näyttää, miten Expo Go:ssa voidaan:

- lähettää **local notification**
- käsitellä käyttäjän klikkaama notifikaatio
- ohjata käyttäjä oikeaan näkymään **Expo Router** -reitityksen kautta
  → Esimerkissä avataan reitti: `/messages/42`

Demossa ei tarvita dev buildia.

---

## 1. Projektin luonti

```sh
npx create-expo-app push-local-demo
cd push-local-demo
```

---

## 2. Asennettavat riippuvuudet

Expo Go:ssa toimivat paketit:

```sh
npx expo install expo-notifications expo-linking
npx expo install expo-router
```

Lisäksi:

```sh
npx expo install react-native-screens react-native-safe-area-context
```

---

## 3. Projektin rakenne

```
push-local-demo/
 ┣ app/
 ┃ ┣ _layout.js
 ┃ ┣ index.js
 ┃ ┗ messages/
 ┃    ┗ [id].js
 ┣ src/
 ┃ ┗ notifications.js
 ┗ app.json
```

---

## 4. Layout-konfiguraatio
### `app/_layout.js`

```js
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#111" },
        headerTintColor: "white",
      }}
    />
  );
}
```

---

## 5. Notification-logiikka
### `src/notifications.js`

Sisältää:

- foreground-notifikaation näyttö
- local notificationin lähetys
- listenerin, joka reagoi käyttäjän klikkaamaan notifikaatioon
- deep link → `router.push("/messages/:id")`

```js
import * as Notifications from "expo-notifications";
import { router } from "expo-router";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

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

export function setupNotificationListener() {
  return Notifications.addNotificationResponseReceivedListener(
    (response) => {
      const data = response.notification.request.content.data;
      console.log("Notification tapped:", data);

      if (data?.screen === "message") {
        router.push(`/messages/${data.id}`);
      }
    }
  );
}
```

---

## 6. Etusivu (lähettää local notificationin)
### `app/index.js`

```js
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
```

---

## 7. Deep link -kohdesivu
### `app/messages/[id].js`

```js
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
```

---

## 8. `app.json` (Expo Go -yhteensopiva)

```json
{
  "expo": {
    "name": "push-local-demo",
    "slug": "push-local-demo"
  }
}
```

---

## Käyttöohje

```sh
npx expo start
```

Sen jälkeen:

1. Avaa projekti **Expo Go** -sovelluksella.
2. Paina "Send Local Notification".
3. Notifikaatio ilmestyy.
4. Klikkaa notifikaatiota.
5. Sovellus avaa reitin:

```
/messages/42
```

---

## Mitä tämä demo opettaa?

- notification **payload + data**
- **deep linking** Expo Routerilla
- toimii Expo Go:ssa ilman buildia
- sama logiikka kuin remote push -notifikaatioissa

