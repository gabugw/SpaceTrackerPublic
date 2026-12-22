import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import PlanetPicture from "../../components/PlanetPicture";
import { PLANETS } from "../../constants/planets";
import { useProfile } from "../../hooks/useProfile";
import { formatKm, formatMiles } from "../../utils/units";

export default function ProfileScreen() {
  const router = useRouter();
  const profile = useProfile();
  const planet =
    PLANETS.find((p) => p.name === profile.favoritePlanet) ?? PLANETS[2];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.top}>
          <PlanetPicture name={planet.name} size={140} />
          <Text style={styles.name}>{profile.name || "Space Explorer"}</Text>
          <Pressable
            style={styles.editButton}
            accessibilityRole="button"
            onPress={() => router.push("/edit-profile")}
          >
            <Text style={styles.editText}>Edit profile</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Closest the ISS has been to you</Text>
          {profile.closestMiles === null ? (
            <Text style={styles.body}>
              No record yet. Tap "How Close to Me?" on the Live tab to start.
            </Text>
          ) : (
            <>
              <Text style={styles.record}>
                {formatMiles(profile.closestMiles, profile.units)}
              </Text>
              {profile.closestAt !== null && (
                <Text style={styles.body}>
                  {new Date(profile.closestAt).toLocaleDateString()}, while the
                  app was open
                </Text>
              )}
            </>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Favorite planet</Text>
          <Text style={styles.planetName}>{planet.name}</Text>
          <Text style={styles.body}>{planet.description}</Text>
          <Text style={styles.body}>
            Radius: {formatKm(planet.radiusKm, profile.units)}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b1210" },
  content: { padding: 24, gap: 16 },
  top: { alignItems: "center", gap: 14, marginBottom: 12 },
  name: {
    color: "#bfff00",
    fontSize: 32,
    textAlign: "center",
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -2,
  },
  editButton: {
    borderWidth: 1.5,
    borderColor: "#bfff00",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  editText: { color: "#bfff00", fontSize: 14, fontFamily: "SpaceMono-Bold" },
  card: { backgroundColor: "#18231f", borderRadius: 20, padding: 20, gap: 6 },
  label: { color: "#fff", fontSize: 14, fontFamily: "SpaceMono-Bold" },
  record: {
    color: "#ff5fb0",
    fontSize: 32,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -1,
  },
  planetName: {
    color: "#bfff00",
    fontSize: 24,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -1,
  },
  body: {
    color: "#c5cfca",
    fontSize: 14,
    lineHeight: 21,
    fontFamily: "SpaceMono-Regular",
  },
});
