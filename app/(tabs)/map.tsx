import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";

import WorldMap from "../../components/WorldMap";
import { useISSPosition } from "../../hooks/useISSPosition";
import { LatLon, milesBetween } from "../../utils/orbit";

export default function MapScreen() {
  const { data, isLoading, isError } = useISSPosition();
  const [user, setUser] = useState<LatLon | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const iss = data && {
    lat: parseFloat(data.iss_position.latitude),
    lon: parseFloat(data.iss_position.longitude),
  };

  const findUser = useCallback(async (ask: boolean) => {
    setLocationError(null);
    setLocating(true);
    try {
      const { status } = ask
        ? await Location.requestForegroundPermissionsAsync()
        : await Location.getForegroundPermissionsAsync();
      if (status !== "granted") {
        if (ask) setLocationError("Location is off. Allow it in Settings.");
        return;
      }
      const { coords } = await Location.getCurrentPositionAsync({});
      setUser({ lat: coords.latitude, lon: coords.longitude });
    } catch {
      if (ask) setLocationError("Couldn't find your location. Try again.");
    } finally {
      setLocating(false);
    }
  }, []);

  // Show the user straight away if they have already allowed location
  useEffect(() => {
    findUser(false);
  }, [findUser]);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <Text style={styles.title}>Live Map</Text>

      <WorldMap iss={iss} northbound={data?.northbound} user={user} />

      <View style={styles.panel}>
        {isLoading && <ActivityIndicator color="#bfff00" />}
        {isError && (
          <Text style={styles.message}>
            {iss
              ? "Can't update right now. Showing the last known position."
              : "Can't reach the ISS feed. Trying again..."}
          </Text>
        )}
        {iss && (
          <Text style={styles.coords}>
            Lat: {iss.lat.toFixed(2)} | Lon: {iss.lon.toFixed(2)}
          </Text>
        )}
        <View style={styles.legend}>
          <View style={[styles.key, { backgroundColor: "#bfff00" }]} />
          <Text style={styles.legendText}>Last 45 min</Text>
          <View style={[styles.key, { backgroundColor: "#fff" }]} />
          <Text style={styles.legendText}>Next 45 min</Text>
        </View>

        {iss && user ? (
          <Text style={styles.distance}>
            {Math.round(milesBetween(user, iss)).toLocaleString()} miles from you
          </Text>
        ) : (
          <Pressable
            style={styles.button}
            accessibilityRole="button"
            disabled={locating}
            onPress={() => findUser(true)}
          >
            <Text style={styles.buttonText}>
              {locating ? "Finding you..." : "Show me on the map"}
            </Text>
          </Pressable>
        )}
        {locationError && <Text style={styles.message}>{locationError}</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b1210" },
  title: {
    color: "#bfff00",
    fontSize: 40,
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -2,
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  panel: { paddingHorizontal: 24, paddingVertical: 16, gap: 10 },
  coords: { color: "#fff", fontSize: 16, fontFamily: "SpaceMono-Bold" },
  legend: { flexDirection: "row", alignItems: "center", gap: 8 },
  key: { width: 8, height: 8, borderRadius: 4 },
  legendText: {
    color: "#c5cfca",
    fontSize: 13,
    fontFamily: "SpaceMono-Regular",
    marginRight: 8,
  },
  distance: { color: "#ff5fb0", fontSize: 20, fontFamily: "SpaceMono-Bold" },
  message: { color: "#ffb3b3", fontSize: 13, fontFamily: "SpaceMono-Regular" },
  button: {
    backgroundColor: "#bfff00",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
  },
  buttonText: { color: "#1e2304", fontFamily: "SpaceMono-Bold" },
});
