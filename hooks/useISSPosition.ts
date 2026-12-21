import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { Fix, isPossibleMove } from "../utils/orbit";

export type ISSNowResponse = {
  message: string;
  timestamp: number;
  iss_position: { latitude: string; longitude: string };
  northbound?: boolean; // unknown until there are two readings
};

let trusted: ISSNowResponse | null = null;
let suspect: ISSNowResponse | null = null;

const toFix = (r: ISSNowResponse): Fix => ({
  lat: parseFloat(r.iss_position.latitude),
  lon: parseFloat(r.iss_position.longitude),
  time: r.timestamp,
});

async function fetchISSNow(): Promise<ISSNowResponse> {
  const res = await fetch("http://api.open-notify.org/iss-now.json");
  if (!res.ok) throw new Error("Failed to fetch ISS position");
  const next: ISSNowResponse = await res.json();

  // Ignore a reading that jumps too far, unless the one after it agrees
  let previous = trusted;
  if (trusted && !isPossibleMove(toFix(trusted), toFix(next))) {
    if (!suspect || !isPossibleMove(toFix(suspect), toFix(next))) {
      suspect = next;
      return trusted;
    }
    previous = suspect;
  }
  suspect = null;

  const change = previous ? toFix(next).lat - toFix(previous).lat : 0;
  trusted = {
    ...next,
    northbound: change === 0 ? previous?.northbound : change > 0,
  };
  return trusted;
}

/** Live ISS position. Only asks for updates while its screen is showing. */
export function useISSPosition(pollIntervalMs = 5000) {
  const [focused, setFocused] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, [])
  );

  return useQuery<ISSNowResponse>({
    queryKey: ["iss-now"],
    queryFn: fetchISSNow,
    refetchInterval: pollIntervalMs,
    retry: 1,
    staleTime: 2000,
    subscribed: focused,
  });
}
