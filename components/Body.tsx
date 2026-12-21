import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";
import { BlurView } from "expo-blur";
import { ScrambleText } from "../utils/Animations";

type SpaceProps = {
  isLoading: boolean;
  isError: boolean;
  position?: { latitude: string; longitude: string };
  timestamp?: Date;
  miles: number | null;
  hasUser: boolean;
  locating: boolean;
  locationError: string | null;
  onHowClose: () => void;
  onOpenMap: () => void;
};

export default function Body({
  isLoading,
  isError,
  position,
  timestamp,
  miles,
  hasUser,
  locating,
  locationError,
  onHowClose,
  onOpenMap,
}: SpaceProps) {
  const distance = miles === null ? null : `${miles.toLocaleString()} miles`;

  return (
    <View style={styles.shadow}>
      <BlurView intensity={30} tint="dark" style={styles.card}>
        <Text style={styles.sectionHeader}>LIVE ORBIT UPDATES</Text>
        <Image
          source={require("../assets/thestation.jpg")}
          style={styles.station}
        />

        {distance && (
          <View accessible accessibilityLabel={`${distance} from you right now`}>
            <ScrambleText text={distance} style={styles.distance} />
            <Text style={styles.distanceNote}>from you right now</Text>
          </View>
        )}

        {isLoading && (
          <View style={styles.loading}>
            <ActivityIndicator color="#bfff00" />
            <Text style={styles.dataText}>Finding the space station...</Text>
          </View>
        )}
        {position && (
          <View>
            <Text style={styles.locationText}>
              Lat: {parseFloat(position.latitude).toFixed(2)} | Lon:{" "}
              {parseFloat(position.longitude).toFixed(2)}
            </Text>
            <Text style={styles.dataText}>
              Updated {timestamp?.toLocaleTimeString()}
            </Text>
          </View>
        )}
        {isError && (
          <Text style={styles.errorText}>
            {position
              ? "Can't update right now. Showing the last known position."
              : "Can't reach the ISS feed. Trying again..."}
          </Text>
        )}

        {locationError && <Text style={styles.errorText}>{locationError}</Text>}
        {hasUser ? (
          <TouchableOpacity
            style={[styles.button, styles.mapButton]}
            activeOpacity={0.8}
            accessibilityRole="button"
            onPress={onOpenMap}
          >
            <Text style={[styles.buttonText, styles.mapButtonText]}>
              See it on the map
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            accessibilityRole="button"
            disabled={locating}
            onPress={onHowClose}
          >
            <Text style={styles.buttonText}>
              {locating ? "Finding you..." : "How Close to Me?"}
            </Text>
          </TouchableOpacity>
        )}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    gap: 16,
    overflow: "hidden",
    backgroundColor: "rgba(11, 18, 16, 0.8)",
  },
  sectionHeader: {
    color: "#bfff00",
    fontSize: 22,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -1,
  },
  station: { width: "100%", height: 180, borderRadius: 10 },
  distance: {
    color: "#bfff00",
    fontSize: 38,
    lineHeight: 48,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -2,
  },
  distanceNote: { color: "#fff", fontSize: 16, fontFamily: "SpaceMono-Regular" },
  loading: { flexDirection: "row", alignItems: "center", gap: 10 },
  locationText: { color: "#fff", fontSize: 16, fontFamily: "SpaceMono-Bold" },
  dataText: { color: "#c5cfca", fontSize: 13, fontFamily: "SpaceMono-Regular" },
  errorText: { color: "#ffb3b3", fontSize: 13, fontFamily: "SpaceMono-Regular" },
  button: {
    backgroundColor: "#c3f62a",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },
  buttonText: { color: "#1e2304", fontSize: 15, fontFamily: "SpaceMono-Bold" },
  mapButton: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#bfff00",
  },
  mapButtonText: { color: "#bfff00" },
});
