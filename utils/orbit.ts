// Orbit and map maths. No React in here, so it is easy to test.

export type LatLon = { lat: number; lon: number };
export type Fix = LatLon & { time: number }; // time in seconds

const INCLINATION = 51.7; // tilt of the ISS orbit, in degrees
const ORBIT_MINUTES = 92.9; // time for one lap
const WESTWARD_DRIFT = 0.2542; // degrees per minute the Earth turns under the orbit
const EARTH_RADIUS_MILES = 3959;

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;
const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** Keeps a longitude between -180 and 180. */
export const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

/** Angle between two places, seen from the centre of the Earth, in radians. */
function angleBetween(a: LatLon, b: LatLon) {
  const h =
    Math.sin(toRad(b.lat - a.lat) / 2) ** 2 +
    Math.cos(toRad(a.lat)) *
      Math.cos(toRad(b.lat)) *
      Math.sin(toRad(b.lon - a.lon) / 2) ** 2;
  return 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/** Distance over the ground, in miles. */
export const milesBetween = (a: LatLon, b: LatLon) =>
  EARTH_RADIUS_MILES * angleBetween(a, b);

/**
 * The ISS covers about 0.06 degrees a second. The feed sometimes returns a
 * position thousands of miles off, so this checks if a move is possible.
 */
export function isPossibleMove(from: Fix, to: Fix) {
  const seconds = to.time - from.time;
  if (seconds < 0) return false;
  if (seconds > 120) return true; // too long ago to judge
  return toDeg(angleBetween(from, to)) <= 0.1 * seconds + 0.5;
}

/** Where the ISS is `minutes` from now (negative for the past). */
export function positionAfter(
  now: LatLon,
  northbound: boolean,
  minutes: number
): LatLon {
  const tilt = toRad(INCLINATION);
  const rising = Math.asin(
    clamp(Math.sin(toRad(now.lat)) / Math.sin(tilt), -1, 1)
  );
  const start = northbound ? rising : Math.PI - rising;
  const angle = start + (2 * Math.PI * minutes) / ORBIT_MINUTES;
  const lonOnOrbit = (u: number) =>
    toDeg(Math.atan2(Math.cos(tilt) * Math.sin(u), Math.cos(u)));

  return {
    lat: toDeg(Math.asin(Math.sin(tilt) * Math.sin(angle))),
    lon: wrapLon(
      now.lon + lonOnOrbit(angle) - lonOnOrbit(start) - WESTWARD_DRIFT * minutes
    ),
  };
}

/** Evenly spaced points on the shortest route between two places. */
export function routeBetween(a: LatLon, b: LatLon, steps = 40): LatLon[] {
  const angle = angleBetween(a, b);
  if (angle < 0.001) return [];
  const xyz = ({ lat, lon }: LatLon) => [
    Math.cos(toRad(lat)) * Math.cos(toRad(lon)),
    Math.cos(toRad(lat)) * Math.sin(toRad(lon)),
    Math.sin(toRad(lat)),
  ];
  const from = xyz(a);
  const to = xyz(b);
  return Array.from({ length: steps - 1 }, (_, i) => {
    const t = (i + 1) / steps;
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const [x, y, z] = from.map((v, n) => p * v + q * to[n]);
    return {
      lat: toDeg(Math.atan2(z, Math.hypot(x, y))),
      lon: toDeg(Math.atan2(y, x)),
    };
  });
}
