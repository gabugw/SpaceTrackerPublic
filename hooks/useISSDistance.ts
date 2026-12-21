import { useEffect } from "react";
import { LatLon, milesBetween } from "../utils/orbit";
import { recordDistance } from "./useProfile";
import { ISSNowResponse } from "./useISSPosition";

/** Miles from the user to the ISS, or null until both are known. */
export function useISSDistance(
  data: ISSNowResponse | undefined,
  user: LatLon | null
) {
  const miles =
    data && user
      ? Math.round(
          milesBetween(user, {
            lat: parseFloat(data.iss_position.latitude),
            lon: parseFloat(data.iss_position.longitude),
          })
        )
      : null;

  // The direction is only known once two readings agree, so waiting for it
  // stops one bad first reading from becoming the record
  const confirmed = data?.northbound !== undefined;
  useEffect(() => {
    if (miles !== null && confirmed) recordDistance(miles);
  }, [miles, confirmed]);

  return miles;
}
