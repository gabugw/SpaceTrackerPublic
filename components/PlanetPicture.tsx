import React from "react";
import { Image, View } from "react-native";
import { PLANETS } from "../constants/planets";

// Shown until these planets have pictures
const PLANET_COLORS: Record<string, string> = {
  Uranus: "#9fe3e6",
  Neptune: "#4a6fe3",
};

type PlanetPictureProps = { name: string; size: number };

export default function PlanetPicture({ name, size }: PlanetPictureProps) {
  const image = PLANETS.find((p) => p.name === name)?.image;
  const box = { width: size, height: size };

  return image ? (
    <Image source={image} style={box} resizeMode="contain" />
  ) : (
    <View
      style={[
        box,
        { borderRadius: size / 2, backgroundColor: PLANET_COLORS[name] },
      ]}
    />
  );
}
