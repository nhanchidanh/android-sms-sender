import React, { useEffect } from "react";
import { Button, View, PermissionsAndroid } from "react-native";
import { sendSms, getSimCards } from "expo-android-sms-sender";

export default function App() {
  useEffect(() => {
    const askPermissions = async () => {
      await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.SEND_SMS);
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE
      );
    };

    askPermissions();
  }, []);

  const onGetSims = async () => {
    const sims = await getSimCards();
    console.log("SIM cards", sims);
  };

  const onSendSms = async () => {
    await sendSms("+84947", "Hello from em iu!");
    console.log("SMS sent");
  };

  return (
    <View style={{ marginTop: 100, gap: 20 }}>
      <Button title="Get SIM cards" onPress={onGetSims} />
      <Button title="Send SMS" onPress={onSendSms} />
    </View>
  );
}
