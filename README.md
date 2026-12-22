# Space Tracker

See where the International Space Station is right now, and how far it is from you.

Space Tracker is a mobile app built with React Native and Expo. It turns live ISS coordinates into something personal: a distance, a path across the world, and a line from you to the station.

<p>
  <img src="docs/home.jpg" width="240" alt="Opening screen showing Mars as Planet of the Day" />
  <img src="docs/live.jpg" width="240" alt="Live tab showing the ISS 5,148 miles away" />
  <img src="docs/map.jpg" width="240" alt="Map tab showing the ISS path over the Atlantic" />
</p>

## Features

- **Planet of the Day:** a different planet and fact each day.
- **Live:** the current position of the ISS and its distance from you.
- **Map:** a halftone world map that follows the ISS, with its path for the last and next 45 minutes.
- **Profile:** your name, favorite planet, and the closest the ISS has been to you while the app was open.
- **Miles or kilometers:** one setting that applies across the app.

Your location is only requested when you tap a button that needs it. Your profile is saved on your phone.

## Run it

You need [Node.js](https://nodejs.org) and either the iOS Simulator, an Android emulator, or a phone with a version of [Expo Go](https://expo.dev/go) that supports SDK 54.

```bash
git clone https://github.com/gabugw/Space-Tracker.git
cd Space-Tracker
npm install
npm start
```

Then press `i` for iOS or `a` for Android, or scan the QR code with your phone.

## How it works

- **Live data:** [React Query](https://tanstack.com/query) asks for a new position every 5 seconds, and only for the tab you are looking at.
- **Bad readings:** the data feed sometimes returns a position thousands of miles off. The app ignores a jump the ISS could not have made, unless the next reading agrees with it.
- **Orbit path:** the path is calculated from the current position, the direction of travel, the tilt of the orbit, and the Earth turning underneath. In one check against live readings, it was 36 miles off after 18 minutes.
- **Distance:** measured over the ground with the haversine formula. It does not include the height of the ISS.
- **Map:** the world is drawn twice, side by side, so the map keeps scrolling smoothly across the date line.

## Project structure

```
app/          Screens and navigation (Expo Router)
components/   Map, live card, header and planet picture
hooks/        ISS position, distance, your location and profile
utils/        Orbit maths, units, shared state and text animation
constants/    Planet facts
assets/       Images and fonts
```

## Built with

React Native, Expo, TypeScript, Expo Router, React Query

## Known limits

- The ISS feed uses `http`, which released iOS and Android apps normally block. It needs an `https` source before release.
- The feed can be slow, so the first position may take several seconds.
- Tested in the iPhone and iPad simulators. The Android version builds but has not been tested on a device.
- The web version is not set up.

## Next

- A secure ISS data source
- "Flying over...", to name the country or ocean below the ISS
- Alerts for when the ISS will be visible from where you are

## Credits

- Background artwork and image editing: [gabugw](https://github.com/gabugw)
- Planet and space station photos: [NASA](https://www.nasa.gov), edited by gabugw
- ISS position: [Open Notify](http://open-notify.org)
- Map outline: [Natural Earth](https://www.naturalearthdata.com), through [world-atlas](https://github.com/topojson/world-atlas)
- Font: [Space Mono](https://github.com/googlefonts/spacemono), under the SIL Open Font License
- Icons: [Ionicons](https://ionic.io/ionicons)

This is a personal project and is not affiliated with or endorsed by NASA.
