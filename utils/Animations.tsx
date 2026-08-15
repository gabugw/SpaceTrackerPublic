import React, { useEffect, useState, useRef } from "react";
import { View, Text, Easing, TextStyle } from "react-native";

type ScrambleTextProps = {
  text: string; // final text to display
  duration?: number; // total scramble duration in ms
  style?: TextStyle; // optional custom text style
};

export function ScrambleText({
  text,
  duration = 800,
  style,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);

  // Use number | null for React Native interval ID
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    scrambleText();

    // Cleanup interval when text changes or component unmounts
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [text]);

  const scrambleText = () => {
    const intervalTime = 30; // ms per frame
    const totalFrames = Math.floor(duration / intervalTime);
    let frame = 0;

    intervalRef.current = setInterval(() => {
      if (frame >= totalFrames) {
        setDisplayText(text); // final text
        if (intervalRef.current !== null) clearInterval(intervalRef.current);
      } else {
        const scrambled = text
          .split("")
          .map((ch) => (/\d/.test(ch) ? randomDigit() : ch))
          .join("");
        setDisplayText(scrambled);
      }
      frame++;
    }, intervalTime) as unknown as number; // TypeScript fix for RN
  };

  const randomDigit = () => {
    return Math.floor(Math.random() * 10).toString();
  };

  return (
    <View>
      <Text style={[{ fontFamily: "monospace", fontSize: 18 }, style]}>
        {displayText}
      </Text>
    </View>
  );
}
