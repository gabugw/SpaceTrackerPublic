import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import PlanetPicture from "../components/PlanetPicture";
import { PLANETS } from "../constants/planets";
import { updateProfile, useProfile } from "../hooks/useProfile";
import { Units } from "../utils/units";

const UNIT_OPTIONS: { value: Units; label: string }[] = [
  { value: "miles", label: "Miles" },
  { value: "km", label: "Kilometers" },
];

export default function EditProfileScreen() {
  const router = useRouter();
  const profile = useProfile();
  // Changes stay on this page until Save is tapped
  const [name, setName] = useState(profile.name);
  const [favoritePlanet, setFavoritePlanet] = useState(profile.favoritePlanet);
  const [units, setUnits] = useState(profile.units);

  const close = () =>
    router.canGoBack() ? router.back() : router.replace("/(tabs)/profile");

  function save() {
    updateProfile({ name: name.trim(), favoritePlanet, units });
    close();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.bar}>
        <Pressable
          style={styles.barButton}
          accessibilityRole="button"
          onPress={close}
        >
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
        <Text style={styles.title}>Edit profile</Text>
        <Pressable
          style={[styles.barButton, styles.barRight]}
          accessibilityRole="button"
          onPress={save}
        >
          <Text style={styles.save}>Save</Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.picture}>
            <PlanetPicture name={favoritePlanet} size={120} />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Add your name"
              placeholderTextColor="#8a9690"
              accessibilityLabel="Name"
              autoCorrect={false}
              maxLength={20}
              returnKeyType="done"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Favorite planet</Text>
            <View style={styles.chips}>
              {PLANETS.map((p) => {
                const selected = p.name === favoritePlanet;
                return (
                  <Pressable
                    key={p.name}
                    style={[styles.chip, selected && styles.chipSelected]}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setFavoritePlanet(p.name)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {p.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Show distances in</Text>
            <View style={styles.chips}>
              {UNIT_OPTIONS.map((option) => {
                const selected = option.value === units;
                return (
                  <Pressable
                    key={option.value}
                    style={[styles.chip, selected && styles.chipSelected]}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setUnits(option.value)}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Text style={styles.footnote}>Saved only on this phone.</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0b1210" },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  barButton: { width: 84, padding: 12 },
  barRight: { alignItems: "flex-end" },
  title: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
    fontFamily: "SpaceMono-Bold",
  },
  cancel: { color: "#c5cfca", fontSize: 15, fontFamily: "SpaceMono-Regular" },
  save: { color: "#bfff00", fontSize: 15, fontFamily: "SpaceMono-Bold" },
  content: { padding: 24, gap: 28 },
  picture: { alignItems: "center" },
  section: { gap: 10 },
  label: { color: "#fff", fontSize: 16, fontFamily: "SpaceMono-Bold" },
  input: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "SpaceMono-Regular",
    backgroundColor: "#18231f",
    borderRadius: 10,
    padding: 14,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: "#18231f",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  chipSelected: { backgroundColor: "#bfff00" },
  chipText: { color: "#fff", fontSize: 14, fontFamily: "SpaceMono-Regular" },
  chipTextSelected: { color: "#1e2304", fontFamily: "SpaceMono-Bold" },
  footnote: { color: "#8a9690", fontSize: 13, fontFamily: "SpaceMono-Regular" },
});
