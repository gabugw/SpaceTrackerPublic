import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>ISS</Text>
      <Text style={styles.secTitle}>Tracker</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 8,
    justifyContent: "center",
    marginHorizontal: 20,
  },
  title: {
    color: "#bfff00ff",
    fontSize: 100,
    lineHeight: 110,
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -6,
    includeFontPadding: false,
    textAlignVertical: "bottom",
    bottom: 0,
  },
  secTitle: {
    color: "#ffffffff",
    fontSize: 30,
    lineHeight: 32,
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -1,
    includeFontPadding: false,
    textAlignVertical: "bottom",
    position: "absolute",
    bottom: 1,
    left: 8,
  },
});
