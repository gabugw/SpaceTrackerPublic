import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LatLon, positionAfter, routeBetween } from "../utils/orbit";

// The part of the world shown in assets/world-dots.png
const TOP_LAT = 80;
const BOTTOM_LAT = -60;
const PATH_MINUTES = 45;

type WorldMapProps = {
  iss?: LatLon;
  northbound?: boolean;
  user?: LatLon | null;
};

type DotProps = LatLon & {
  scale: number;
  size: number;
  color: string;
  opacity?: number;
};

const place = (lat: number, lon: number, scale: number, size: number) => ({
  left: (lon + 180) * scale - size / 2,
  top: (TOP_LAT - lat) * scale - size / 2,
  width: size,
  height: size,
  borderRadius: size / 2,
});

function Dot({ lat, lon, scale, size, color, opacity = 1 }: DotProps) {
  return (
    <View
      style={[
        styles.dot,
        place(lat, lon, scale, size),
        { backgroundColor: color, opacity },
      ]}
    />
  );
}

export default function WorldMap({ iss, northbound, user }: WorldMapProps) {
  const { width: screenWidth } = useWindowDimensions();
  const [height, setHeight] = useState(0);
  const [following, setFollowing] = useState(true);
  const scroller = useRef<ScrollView>(null);
  const lastX = useRef<number | null>(null);
  const pulse = useRef(new Animated.Value(0)).current;

  const scale = height / (TOP_LAT - BOTTOM_LAT); // points per degree
  const worldWidth = 360 * scale;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  // Keep the ISS in the middle. The world is drawn twice, side by side, so
  // there is always map on both sides of it, even at the date line.
  const issLon = iss?.lon;
  useEffect(() => {
    if (issLon === undefined || !following || !scale) return;
    const lon = issLon < 0 ? issLon + 360 : issLon;
    const x = (lon + 180) * scale - screenWidth / 2;
    const isSmallMove =
      lastX.current !== null && Math.abs(x - lastX.current) < worldWidth / 2;
    scroller.current?.scrollTo({ x, animated: isSmallMove });
    lastX.current = x;
  }, [issLon, following, scale, screenWidth, worldWidth]);

  const minutes = Array.from({ length: PATH_MINUTES }, (_, i) => i + 1);
  const hasPath = iss && northbound !== undefined;
  const past = hasPath
    ? minutes.map((m) => positionAfter(iss, northbound, -m))
    : [];
  const next = hasPath
    ? minutes.map((m) => positionAfter(iss, northbound, m))
    : [];
  const route = iss && user ? routeBetween(user, iss) : [];

  const renderWorld = (copy: number) => (
    <View key={copy} style={{ width: worldWidth, height }}>
      <Image
        source={require("../assets/world-dots.png")}
        style={{ width: worldWidth, height, tintColor: "#4a6b5c" }}
        resizeMode="stretch"
      />
    </View>
  );

  const renderMarkers = (copy: number) => (
    <View
      key={`markers-${copy}`}
      style={[styles.markers, { left: copy * worldWidth, width: worldWidth }]}
    >
      {next.map((p, i) => (
        <Dot key={`n${i}`} {...p} scale={scale} size={3} color="#fff" opacity={0.6} />
      ))}
      {past.map((p, i) => (
        <Dot
          key={`p${i}`}
          {...p}
          scale={scale}
          size={5}
          color="#bfff00"
          opacity={1 - (i / PATH_MINUTES) * 0.75}
        />
      ))}
      {route.map((p, i) => (
        <Dot key={`r${i}`} {...p} scale={scale} size={3} color="#ff5fb0" />
      ))}
      {user && <Dot {...user} scale={scale} size={14} color="#ff5fb0" />}
      {iss && (
        <>
          <Animated.View
            style={[
              styles.dot,
              place(iss.lat, iss.lon, scale, 22),
              {
                backgroundColor: "#bfff00",
                opacity: pulse.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.6, 0],
                }),
                transform: [
                  {
                    scale: pulse.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 3],
                    }),
                  },
                ],
              },
            ]}
          />
          <View
            style={[styles.dot, styles.iss, place(iss.lat, iss.lon, scale, 22)]}
          />
          <Text
            style={[
              styles.issLabel,
              {
                left: (iss.lon + 180) * scale + 16,
                top: (TOP_LAT - iss.lat) * scale - 12,
              },
            ]}
          >
            ISS
          </Text>
        </>
      )}
    </View>
  );

  return (
    <View
      style={styles.frame}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
    >
      {height > 0 && (
        <ScrollView
          ref={scroller}
          horizontal
          bounces={false}
          showsHorizontalScrollIndicator={false}
          onScrollBeginDrag={() => setFollowing(false)}
          accessibilityLabel="World map showing the ISS"
        >
          {[0, 1].map(renderWorld)}
          {[0, 1].map(renderMarkers)}
        </ScrollView>
      )}
      {iss && !following && (
        <Pressable
          style={styles.follow}
          accessibilityRole="button"
          onPress={() => {
            lastX.current = null;
            setFollowing(true);
          }}
        >
          <Text style={styles.followText}>Back to ISS</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, overflow: "hidden" },
  markers: { position: "absolute", top: 0, bottom: 0 },
  dot: { position: "absolute" },
  iss: { backgroundColor: "#bfff00", borderWidth: 4, borderColor: "#0b1210" },
  issLabel: {
    position: "absolute",
    color: "#bfff00",
    fontSize: 16,
    fontFamily: "SpaceMono-Bold",
    textShadowColor: "#0b1210",
    textShadowRadius: 6,
  },
  follow: {
    position: "absolute",
    right: 16,
    bottom: 12,
    backgroundColor: "#bfff00",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  followText: { color: "#1e2304", fontFamily: "SpaceMono-Bold" },
});
