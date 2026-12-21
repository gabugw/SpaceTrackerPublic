import { useCallback, useState } from "react";
import * as Location from "expo-location";
import { LatLon } from "../utils/orbit";
import { createStore } from "../utils/store";

// Shared, so finding yourself on one screen shows you on the others too
const userStore = createStore<LatLon | null>(null);

export function useUserLocation() {
  const user = userStore.use();
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  /** Pass `ask: false` to only look if location is already allowed. */
  const findUser = useCallback(async (ask: boolean) => {
    setLocationError(null);
    setLocating(true);
    try {
      const { status } = ask
        ? await Location.requestForegroundPermissionsAsync()
        : await Location.getForegroundPermissionsAsync();
      if (status !== "granted") {
        if (ask) setLocationError("Location is off. Allow it in Settings.");
        return;
      }
      const { coords } = await Location.getCurrentPositionAsync({});
      userStore.set({ lat: coords.latitude, lon: coords.longitude });
    } catch {
      if (ask) setLocationError("Couldn't find your location. Try again.");
    } finally {
      setLocating(false);
    }
  }, []);

  return { user, locating, locationError, findUser };
}
