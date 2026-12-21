import React, { useEffect, useRef, useState } from "react";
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
  error?: Error | null;
  position?: {
    latitude: string;
    longitude: string;
  } | null;
  timestamp?: Date | null;
  handleHowClose: () => void;
  closeError?: string | null;
  closeLoading?: boolean;
};

export default function Body({
  isLoading,
  isError,
  error,
  position,
  timestamp,
  handleHowClose,
  closeError,
  closeLoading = false,
}: SpaceProps) {
  const formattedCoords = position
    ? `Lat: ${parseFloat(position.latitude).toFixed(4)} | Lon: ${parseFloat(
        position.longitude
      ).toFixed(4)}`
    : "No location data";
  return (
    <View style={styles.shadowContainer}>
      <BlurView intensity={2} tint="light" style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.sectionHeader}>LIVE ORBIT UPDATES</Text>
        </View>
        <View style={styles.shadowContainer}>
          <Image
            source={require("../assets/thestation.jpg")}
            style={styles.thestation}
          />
        </View>
        {/* <Animated.View style={{ transform: [{ scale: pulse }] }}>
        </Animated.View> */}
        <View style={styles.issRow}>
          <View style={{ flex: 1, marginHorizontal: 8 }}>
            {isLoading && <ActivityIndicator />}
            {isError && (
              <Text style={styles.errorText}>
                Error: {(error as Error).message}
              </Text>
            )}
            {!isLoading && !isError && position && (
              <>
                <ScrambleText
                  key={formattedCoords}
                  text={formattedCoords}
                  style={styles.locationText}
                />
                <Text style={styles.dataText}>
                  Last updated: {timestamp?.toLocaleString()}
                </Text>
              </>
            )}
          </View>
        </View>

        {closeError && <Text style={styles.closeError}>{closeError}</Text>}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handleHowClose}
          disabled={closeLoading}
        >
          <Text style={styles.buttonText}>
            {closeLoading ? "Finding you..." : "How Close to Me?"}
          </Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  thestation: {
    width: "100%",
    height: "auto",
    aspectRatio: 1,
    borderRadius: 10,
  },
  card: {
    borderRadius: 20,
    padding: 16,
    paddingHorizontal: 24,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  issRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  issIconText: {
    fontSize: 32,
  },
  buttonText: {
    color: "#1e2304ff",
    fontWeight: "600",
    fontFamily: "SpaceMono-Regular",
  },
  button: {
    backgroundColor: "rgba(195, 246, 42, 1)",
    paddingVertical: 12,
    borderRadius: 10,
    marginVertical: 6,
    marginBottom: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8, // Android shadow
    padding: 20,
  },
  issIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#081126",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  dataText: {
    color: "#ffffffff",
    fontSize: 8,
    fontFamily: "SpaceMono-Regular",
  },
  cardTitle: {
    color: "#f6f7fb",
    fontWeight: "700",
    margin: 6,
    fontFamily: "SpaceMono-Bold",
    fontSize: 20,
    textAlign: "center",
  },
  errorText: { color: "#ffb3b3", marginTop: 8, fontFamily: "SpaceMono-Bold" },
  closeError: {
    color: "#ffffffff",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 10,
    overflow: "hidden",
    padding: 10,
    fontSize: 13,
    textAlign: "center",
    fontFamily: "SpaceMono-Regular",
  },
  shadowContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8, // Android shadow
    backgroundColor: "rgba(255, 255, 12, 0.1)",
    borderRadius: 20,
  },
  header: {
    marginHorizontal: 20,
    width: "100%",
    padding: 6,
  },
  title: {
    color: "#bfff00ff",
    fontSize: 100,
    lineHeight: 110,
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -6,
    includeFontPadding: false,
  },
  locationText: {
    color: "#bfff00ff",
    fontSize: 16,
    marginTop: 12,
    fontFamily: "SpaceMono-Italic",
    lineHeight: 22,
    letterSpacing: -1,
  },
  sectionHeader: {
    color: "#bfff00ff",
    fontSize: 25,
    marginTop: 4,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -1,
  },
});
