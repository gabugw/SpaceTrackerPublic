export type Units = "miles" | "km";

const KM_PER_MILE = 1.609344;

const label = (value: number, units: Units) =>
  `${Math.round(value).toLocaleString()} ${units}`;

/** Turns a distance in miles into text such as "4,013 miles" or "6,458 km". */
export const formatMiles = (miles: number, units: Units) =>
  label(units === "km" ? miles * KM_PER_MILE : miles, units);

/** The same, for a distance that starts out in kilometers. */
export const formatKm = (km: number, units: Units) =>
  label(units === "km" ? km : km / KM_PER_MILE, units);
