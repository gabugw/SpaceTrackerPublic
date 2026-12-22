import React from "react";
import { Image } from "react-native";
import { PLANETS } from "../constants/planets";

type PlanetPictureProps = { name: string; size: number };

export default function PlanetPicture({ name, size }: PlanetPictureProps) {
  return (
    <Image
      source={PLANETS.find((p) => p.name === name)?.image}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
