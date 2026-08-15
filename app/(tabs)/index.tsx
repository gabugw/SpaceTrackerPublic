import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Platform,
  ImageBackground,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";
import { useFonts } from "expo-font";

import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import Header from "../../components/Header";
import Body from "../../components/Body";

// ------------------ Types ------------------
type ISSPosition = {
  latitude: string;
  longitude: string;
};
type ISSNowResponse = {
  message: string;
  timestamp: number;
  iss_position: ISSPosition;
};

// ------------------ API Helpers ------------------
async function fetchISSNow(): Promise<ISSNowResponse> {
  const res = await fetch("http://api.open-notify.org/iss-now.json");
  if (!res.ok) throw new Error("Failed to fetch ISS position");
  return res.json();
}

const queryClient = new QueryClient();

// ------------------ Hooks ------------------
function useISSPosition(pollIntervalMs = 5000) {
  return useQuery<ISSNowResponse>({
    queryKey: ["iss-now"],
    queryFn: fetchISSNow,
    refetchInterval: pollIntervalMs,
    retry: 1,
    staleTime: 2000,
  });
}

// ------------------ Main App ------------------
export default function App() {
  const [fontsLoaded] = useFonts({
    "SpaceMono-Regular": require("../../assets/fonts/SpaceMono-Regular.ttf"),
    "SpaceMono-Bold": require("../../assets/fonts/SpaceMono-Bold.ttf"),
    "SpaceMono-BoldItalic": require("../../assets/fonts/SpaceMono-BoldItalic.ttf"),
    "SpaceMono-Italic": require("../../assets/fonts/SpaceMono-Italic.ttf"),
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ImageBackground
        source={require("../../assets/ssi.jpg")}
        resizeMode="cover"
        style={styles.image}
      >
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <Header />
            <Main />
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </QueryClientProvider>
  );
}

const Main: React.FC = () => {
  const { data, isLoading, isError, error } = useISSPosition(5000);
  const [closeError, setCloseError] = useState<string | null>(null);
  const [closeLoading, setCloseLoading] = useState(false);

  const position = data?.iss_position;
  const timestamp = data?.timestamp
    ? new Date(data.timestamp * 1000)
    : undefined;

  async function handleHowClose() {
    setCloseError(null);
    setCloseLoading(true);

    try {
      if (Platform.OS !== "web")
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setCloseError("Location permission denied.");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const userLat = loc.coords.latitude;
      const userLon = loc.coords.longitude;

      if (position) {
        const issLat = parseFloat(position.latitude);
        const issLon = parseFloat(position.longitude);
        const distance = haversine(userLat, userLon, issLat, issLon);

        alert(`🛰️ ISS is ${distance.toFixed(0)} miles away from you!`);
      } else {
        setCloseError("ISS position not available yet.");
      }
    } catch (err: any) {
      setCloseError(err.message);
    } finally {
      setCloseLoading(false);
    }
  }

  return (
    <View style={styles.main}>
      <Body
        isLoading={isLoading}
        isError={isError}
        error={error}
        position={position}
        timestamp={timestamp}
        handleHowClose={handleHowClose}
      />
    </View>
  );
};

function haversine(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 3959; // Earth radius in miles
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ------------------ Styles ------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight || 20,
  },

  main: { flex: 1, padding: 16 },

  hintText: { color: "#9aa3c7", fontSize: 12, marginTop: 6 },

  errorText: { color: "#ffb3b3", marginTop: 8 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(3,6,12,0.6)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#071126",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "70%",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  passRow: {
    backgroundColor: "#081225",
    borderRadius: 10,
    padding: 12,
    marginVertical: 4,
  },
  passTime: { color: "#eaf0ff", fontWeight: "600" },
  passDuration: { color: "#9aa3c7", marginTop: 4 },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#2b6ef6",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 6,
    alignItems: "center",
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
});
