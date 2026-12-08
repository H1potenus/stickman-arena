<p align="center">
  <img src="build/icon.png" width="96" alt="Stickman Arena icon">
</p>

<h1 align="center">Stickman Arena</h1>

<p align="center">
  A chaotic stickman brawl &amp; physics sandbox. Ragdoll physics, an autonomous fighting AI,<br>
  weapons raining from the sky, giant bosses, and a mode where everyone teams up against <b>your mouse cursor</b>.
</p>

<p align="center">
  <a href="https://github.com/H1potenus/stickman-arena/releases/latest"><img src="https://img.shields.io/github/v/release/H1potenus/stickman-arena?label=download&style=for-the-badge" alt="Download"></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Browser-0078D6?style=for-the-badge" alt="Windows and browser">
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="MIT">
</p>

![Weapon rain](docs/screenshots/02-weapon-rain.png)

## ⬇ Download

Go to [**Releases**](https://github.com/H1potenus/stickman-arena/releases/latest) and pick one:

| File | What it is |
|---|---|
| `StickmanArena-1.0.0-Portable.exe` | No installation. Double-click and play. |
| `StickmanArena-1.0.0-Setup.exe` | Installer: lets you choose a folder and adds a desktop shortcut. |

> The .exe files aren't code-signed, so Windows SmartScreen may say *"Windows protected your PC"*.
> Click **More info → Run anyway**.

**No install at all?** The whole game is a single file: download [`index.html`](index.html) and open it in any
modern browser.

## Features

- **Position-based (PBD / Verlet) physics.** While standing, joints are driven toward a procedural pose.
  When hit, the drive switches off and the body ragdolls, then the stickman gets back up.
- **Autonomous fighting AI:** punch combos, high kicks, flying dropkicks, jump stomps with shockwaves,
  back-flip dodges, grab-and-throw (or suplex), and weapon use.
- **Weapons:** sword, staff, hammer, bow and pistol. Empty weapons get thrown at opponents.
- **Your mouse is part of the fight:** grab any stickman or weapon, drag and throw it (walls hurt!),
  right-click for an explosion.
- **Attack the Mouse mode:** waves of stickmen team up against your cursor, throw ropes at it and try to
  pull it down. Shake the mouse fast to snap the ropes.
- **Team battle** (Red vs Blue), **zero gravity**, **slow motion**, **giant bosses**, automatic rounds with a winner banner,
  synthesized sound effects, a kill feed and comic-style hit text.

## Screenshots

| Free-for-all | Giant boss |
|---|---|
| ![Brawl](docs/screenshots/01-brawl.png) | ![Giant boss](docs/screenshots/03-giant-boss.png) |

| Team battle | Zero gravity |
|---|---|
| ![Team battle](docs/screenshots/04-team-battle.png) | ![Zero gravity](docs/screenshots/05-zero-gravity.png) |

## Controls

| Input | Action |
|---|---|
| **Hold left click** | Grab a stickman / weapon, drag, release to throw |
| **Right click** / **E** | Explosion at the cursor |
| **Space** | Slow motion |
| **Q** | Drop a stickman at the cursor |
| **B** | Add a giant boss |
| **W** | Drop a weapon at the cursor |
| **M** | Switch mode (Free-for-all / Attack the Mouse) |
| **T** | Teams on/off (Red vs Blue) |
| **G** | Gravity on/off |
| **R** / **C** | Reset the scene / clear everything |
| **H** | Hide the help text |
| **F11** | Full screen (desktop app) |

All of these are also available as buttons in the top bar.

## Running from source

The game itself needs nothing: open `index.html` in a browser.

To run or build the desktop app you need [Node.js](https://nodejs.org/) 20+:

```powershell
git clone https://github.com/H1potenus/stickman-arena.git
cd stickman-arena
npm install
npm start          # run the desktop app
npm run dist       # build the portable exe and the installer into dist/
npm run capture    # save screenshots to docs/screenshots/
```

## Project layout

```
index.html          the whole game: canvas rendering, physics, AI, input, sound (WebAudio), UI
electron/main.cjs   desktop wrapper (window, F11 full screen, --capture screenshot mode)
build/icon.png      app icon
```

## License

[MIT](LICENSE)
