import { File, Paths } from "expo-file-system";
import { createStore } from "../utils/store";
import { Units } from "../utils/units";

export type Profile = {
  name: string;
  favoritePlanet: string;
  units: Units;
  closestMiles: number | null;
  closestAt: number | null; // time in milliseconds
};

const EMPTY: Profile = {
  name: "",
  favoritePlanet: "Earth",
  units: "miles",
  closestMiles: null,
  closestAt: null,
};

// Saved on this phone only
const getFile = () => new File(Paths.document, "profile.json");

function load(): Profile {
  try {
    const file = getFile();
    return file.exists ? { ...EMPTY, ...JSON.parse(file.textSync()) } : EMPTY;
  } catch (error) {
    console.warn("Couldn't read the saved profile", error);
    return EMPTY;
  }
}

const profileStore = createStore<Profile>(load());

export const useProfile = profileStore.use;

export function updateProfile(changes: Partial<Profile>) {
  const next = { ...profileStore.get(), ...changes };
  profileStore.set(next);
  try {
    const file = getFile();
    if (!file.exists) file.create();
    file.write(JSON.stringify(next));
  } catch (error) {
    console.warn("Couldn't save the profile", error);
  }
}

/** Remembers the closest the ISS has been while the app was open. */
export function recordDistance(miles: number) {
  const { closestMiles } = profileStore.get();
  if (closestMiles === null || miles < closestMiles) {
    updateProfile({ closestMiles: miles, closestAt: Date.now() });
  }
}
