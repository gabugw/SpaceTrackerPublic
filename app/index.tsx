import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  Image,
} from "react-native";
import { Link } from "expo-router";
import { useFonts } from "expo-font";
import { PLANETS } from "../constants/planets";
import { BlurView } from "expo-blur";

function getPlanetOfTheDay() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  return PLANETS[dayOfYear % PLANETS.length];
}

export default function Landing() {
  const planet = getPlanetOfTheDay();

  const [fontsLoaded] = useFonts({
    "SpaceMono-Regular": require("../assets/fonts/SpaceMono-Regular.ttf"),
    "SpaceMono-Bold": require("../assets/fonts/SpaceMono-Bold.ttf"),
    "SpaceMono-BoldItalic": require("../assets/fonts/SpaceMono-BoldItalic.ttf"),
    "SpaceMono-Italic": require("../assets/fonts/SpaceMono-Italic.ttf"),
  });

  if (!fontsLoaded) return null; // avoid iOS crashes

  return (
    <ImageBackground
      source={require("../assets/ssi.jpg")}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Space Facts</Text>
        <Text style={styles.secTitle}>Planet of the Day</Text>
        <Image source={planet.image} style={styles.image} />
        <Text style={styles.subtitle}> </Text>
        <Text style={styles.subtitle}>{planet.name}</Text>
        <Text style={styles.subtitle}>{planet.fact}</Text>
        <><BlurView>
          </BlurView></>
        <Link href="/(tabs)" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Enter App</Text>
          </Pressable>
        </Link>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#bfff00ff",
    fontSize: 60,
    lineHeight: 110,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -2,
    // includeFontPadding: false,
    textAlignVertical: "bottom",
    bottom: 0,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#ffffffff",
    marginBottom: 32,
    fontFamily: "SpaceMono-Bold",
    letterSpacing: -1,
  },
  button: {
    backgroundColor: "#2e78b7",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  background: {
    flex: 1,
    justifyContent: "center",
  },
  header: {
    padding: 8,
    justifyContent: "center",
    marginHorizontal: 20,
  },
  secTitle: {
    color: "#ffffffff",
    fontSize: 30,
    lineHeight: 32,
    fontFamily: "SpaceMono-BoldItalic",
    letterSpacing: -1,
    includeFontPadding: false,
    bottom: 1,
    left: 8,
  },
  image: {
    padding: 32,
    width: "80%",
    resizeMode: "contain",
    height: 300,
    shadowRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowOffset: { width: 10, height: 10 },
  },
});
