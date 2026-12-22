import React from "react";
import {
  View,
  StyleSheet,
  Platform,
  ImageBackground,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import Header from "../../components/Header";
import Body from "../../components/Body";
import { useISSPosition } from "../../hooks/useISSPosition";
import { useISSDistance } from "../../hooks/useISSDistance";
import { useProfile } from "../../hooks/useProfile";
import { useUserLocation } from "../../hooks/useUserLocation";
import { formatMiles } from "../../utils/units";

export default function LiveScreen() {
  const router = useRouter();
  const { data, isLoading, isError } = useISSPosition();
  const { user, locating, locationError, findUser } = useUserLocation();
  const { units } = useProfile();
  const miles = useISSDistance(data, user);

  function handleHowClose() {
    if (Platform.OS !== "web") {
      // A missing buzz should never stop the button from working
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    findUser(true);
  }

  return (
    <ImageBackground
      source={require("../../assets/ssi.jpg")}
      resizeMode="cover"
      style={styles.image}
    >
      <SafeAreaView style={styles.container} edges={["top"]}>
        <ScrollView>
          <Header />
          <View style={styles.main}>
            <Body
              isLoading={isLoading}
              isError={isError}
              position={data?.iss_position}
              timestamp={data ? new Date(data.timestamp * 1000) : undefined}
              distance={miles === null ? null : formatMiles(miles, units)}
              hasUser={user !== null}
              locating={locating}
              locationError={locationError}
              onHowClose={handleHowClose}
              onOpenMap={() => router.navigate("/(tabs)/map")}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: { flex: 1 },
  container: { flex: 1 },
  main: { padding: 16 },
});
