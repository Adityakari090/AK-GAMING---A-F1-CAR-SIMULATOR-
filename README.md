# AK GAMING

**AK GAMING** is an open-source, browser-based F1 and motorsport racing simulator featuring 500 Hz vehicle dynamics, a thermal tyre model, dynamic weather, AI races, time trials, peer-to-peer multiplayer, and wheel force-feedback support.

> AK GAMING is an independent fork based on LibreCorsa, unaffiliated with Formula 1, the FIA, any team, or any circuit.

---

## Run locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or newer) and `npm`
- [Git](https://git-scm.com/)

### Step-by-step setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Adityakari090/AK-GAMING---A-F1-CAR-SIMULATOR-.git
   cd AK-GAMING---A-F1-CAR-SIMULATOR-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   Visit [http://localhost:3000](http://localhost:3000) to launch **AK GAMING**.

5. **Optional: typecheck & production build**
   ```bash
   npm run typecheck   # verify TypeScript
   npm run build       # static export into ./out
   ```

---

## Features

- **500 Hz fixed-step physics** (four 2 kHz sub-steps) with a 6-DOF rigid body and three-strip thermal tyre model.
- **Cars & classes**: 2026-, 2025-, and 2007-regulation open-wheelers, GT3s, prototypes, classic racers, and road cars.
- **Dynamic weather & surfaces**: rain pooling, drying racing lines, tyre spray, and seven times of day.
- **Game modes**: Career mode, AI races with pit stops and flags, time trials, ghosts, lap telemetry, replays, and peer-to-peer multiplayer.
- **Input & hardware**: Keyboard, gamepad (Xbox / PlayStation), touch controls, WebHID force-feedback wheels, triple-monitor, and WebXR VR support.

---

## Controls

| Input | Action |
| :-- | :-- |
| `W` / `↑` · `S` / `↓` | Throttle · brake |
| `F` · `G` | Half throttle · half brake |
| `A` / `D` or `←` / `→` | Steer |
| `E` / `Q` · `N` | Upshift / downshift · neutral |
| `Space` / `Shift` / `B` | Boost |
| `Z` | Overtake Mode toggle |
| `X` | Active aero (Z-mode / X-mode) or DRS |
| `\` | Pit speed limiter |
| `C` | Cycle driving cameras |
| `T` | Instant replay |
| `R` | Racing and braking line |
| `Esc` | Pause menu |

Every binding can be customized in-game under **Controls**.

---

## Development scripts

| Script | Description |
| :-- | :-- |
| `npm run dev` | Start Next.js development server at `http://localhost:3000` |
| `npm run build` | Build static export into `./out` |
| `npm run typecheck` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm run verify` | Run the verification test suites |
| `npm run race:headless` | Run a headless full-physics AI race |
| `npm run physics:report` | Regenerate physics validation charts |
| `npm run ffb` | Start local force-feedback and UDP telemetry bridge |

The stack is **Next.js 16**, **React 19**, **Three.js** (WebGL2), **Web Audio API**, **WebRTC**, **WebHID**, and **Tailwind CSS 4**.

---

## License, attribution & credits

- **Source code**: Licensed under the [GNU Affero General Public License v3.0 or later](LICENSE) (`AGPL-3.0-or-later`) with [additional terms](ADDITIONAL-TERMS.md). Code released before 15 November 2026 remains under the MIT License. Source for this fork is hosted at [github.com/Adityakari090/AK-GAMING---A-F1-CAR-SIMULATOR-](https://github.com/Adityakari090/AK-GAMING---A-F1-CAR-SIMULATOR-).
- **Attribution**: Powered by LibreCorsa — distributed or hosted copies retain the "Powered by LibreCorsa" notice per [ADDITIONAL-TERMS.md](ADDITIONAL-TERMS.md) and [TRADEMARK.md](TRADEMARK.md).
- **Assets & third-party notices**: Car, circuit, and audio licences are listed in [CREDITS.md](CREDITS.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Hosted car and circuit models are not shipped in this repository.
