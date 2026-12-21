import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Platform,
  ImageBackground,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";

import Header from "../../components/Header";
import Body from "../../components/Body";
import { useISSPosition } from "../../hooks/useISSPosition";
import { milesBetween } from "../../utils/orbit";

// ------------------ Main App ------------------
export default function App() {
  return (
    <ImageBackground
      source={require("../../assets/ssi.jpg")}
      resizeMode="cover"
      style={styles.image}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Header />
          <Main />
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const Main: React.FC = () => {
  const { data, isLoading, isError, error } = useISSPosition(5000);
  const [closeError, setCloseError] = useState<string | null>(null);
  const [closeLoading, setCloseLoading] = useState(false);

  const position = data?.iss_position;
  const timestamp = data?.timestamp
    ? new Date(data.timestamp * 1000)
    : undefined;

  async function handleHowClose() {
    setCloseError(null);
    setCloseLoading(true);

    try {
      if (Platform.OS !== "web")
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setCloseError(
          "Location is off. Allow it in Settings to see how close the ISS is."
        );
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const userLat = loc.coords.latitude;
      const userLon = loc.coords.longitude;

      if (position) {
        const issLat = parseFloat(position.latitude);
        const issLon = parseFloat(position.longitude);
        const distance = milesBetween(
          { lat: userLat, lon: userLon },
          { lat: issLat, lon: issLon }
        );

        alert(`🛰️ ISS is ${distance.toFixed(0)} miles away from you!`);
      } else {
        setCloseError("ISS position not available yet.");
      }
    } catch (err: any) {
      setCloseError(err.message);
    } finally {
      setCloseLoading(false);
    }
  }

  return (
    <View style={styles.main}>
      <Body
        isLoading={isLoading}
        isError={isError}
        error={error}
        position={position}
        timestamp={timestamp}
        handleHowClose={handleHowClose}
        closeError={closeError}
        closeLoading={closeLoading}
      />
    </View>
  );
};

// ------------------ Styles ------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  main: { flex: 1, padding: 16 },

  hintText: { color: "#9aa3c7", fontSize: 12, marginTop: 6 },

  errorText: { color: "#ffb3b3", marginTop: 8 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(3,6,12,0.6)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#071126",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "70%",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  passRow: {
    backgroundColor: "#081225",
    borderRadius: 10,
    padding: 12,
    marginVertical: 4,
  },
  passTime: { color: "#eaf0ff", fontWeight: "600" },
  passDuration: { color: "#9aa3c7", marginTop: 4 },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#2b6ef6",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 6,
    alignItems: "center",
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
});
