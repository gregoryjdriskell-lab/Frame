# Procedural Flat-Lay Lighting Plot Generator

A planning tool for **real production teams**: the gaffer, camera department and sound department. It outputs rigging positions, meter readings, lens data and mic placement for an actual shoot.

A React + Vite single-page app that **solves** a cinematography setup from first principles and draws it as a top-down lighting plot, a through-the-lens wireframe, and a written rationale. There are no stored looks: every position, angle, ratio, Kelvin value and sentence comes from the inputs.

## Run

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this folder to a GitHub repo on the `main` branch.
2. Go to **Settings → Pages → Source** and pick **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes on every push. `vite.config.js` uses `base: './'`, so the app works at any `/<repo>/` path.

## Using the interface

- **Sections collapse.** Every panel group (Scene, Lens, Camera Move, the readouts, Storyboard, Why This Works) folds up. When closed, it shows a one-line summary. Open/closed state is remembered in your browser.
- **Hover tags.** Anything with a dotted underline explains itself on hover, keyboard focus or tap, often with a line computed from the current scene. The text lives in `src/glossary.js`.
- **Less on the plot by default.** Fixture labels show one line. Turn on the **details** layer for second lines, shadow sizes and the full camera tag, or hover a fixture for its full spec.
- **Readable colour.** Kelvin-coloured text is lightened, keeping its hue, until it reaches at least 6:1 contrast against the plot.

## What the engine computes (`src/engine/engine.js`)

| Output | Model |
|---|---|
| Format & aspect | Capture format is chosen separately from the aspect ratio: digital (Super 35, Full Frame, Anamorphic 2×) and film (35mm silent full aperture, Academy 35, VistaVision, 65mm 5-perf spherical / Super Panavision 70 at 2.20:1, Ultra Panavision 70 at 2.76:1 with a 1.25× squeeze, IMAX 15/70 at 1.43:1). Each film format carries its real camera gate, squeeze, circle of confusion and a typical close-focus distance, and picking one switches to its native aspect. The ratio is extracted from the gate (top/bottom or side crop). Anamorphic width is de-squeezed, so the monitor view and framing maths match what the audience sees |
| Field of view | `FOV = 2·atan(w / 2f)` on the extracted frame width |
| Lens distortion | Representative radial distortion `r' = r(1 + k₁r²)` by field of view and format: wide primes barrel, long lenses pincushion slightly, anamorphics add barrel. Shown in the viewfinder (toggle the *distortion* layer) and in the readout |
| Subject distance | Solved from the tone's shot size: `D = frameHeight · f / sensorHeight`, then widened if a dialogue pair won't fit |
| Depth of field | Hyperfocal `H = f²/(N·c) + f`, with the format's c (0.025 mm for 35mm-class gates, up to 0.06 mm for IMAX); near/far limits; blur-disc size at the background |
| Subject placement | Rule-of-thirds offset `x = D·(w/6)/f`, nose turned toward lead room, 180° line for dialogue, crowd eyelines driven by the tone |
| Key light | Azimuth off the lens axis (short or broad side), elevation, and a modifier chosen from time × environment × softness (window ray-cast to the wall, sun, silk, book light, softbox, Fresnel); pushed out of the frustum when it would be in shot |
| Contrast | The environment's *natural* ratio (bounce × source size + ambient) is compared with the tone's *target* ratio. The gap decides between negative fill, passive bounce and active fill |
| Colour | Black-body Kelvin → RGB rendered relative to the camera's white balance; mired differences between sources and the nearest CTO/CTB gel |
| Shadows | Length `1.7 m / tan(elevation)`; penumbra = length × the source's angular size |
| Exposure | `E = 250·N²/(t·ISO)` with ISO/EI (25–3200) and shutter angle as controls. On film formats, or below ISO 800, the readout adds a **Film stock** line naming the EI class (a generic class, not a product claim) (t = angle / 360 / 24 fps). Gives key and fill meter readings, ND against sun or sky, and the key fixture's output class. Flags mains-practical flicker at 180° (use 172.8° at 50 Hz) and subjects inside the lens's close-focus distance |
| Viewfinder | Pinhole projection with camera height, pitch solved to put the eyes on the tone's target line, Dutch angle, and DoF blur on each figure |
| Composition | Negative space and headroom measured by rasterising the projected subject bounds |

**Camera support** is chosen separately: Sticks, Dolly, Slider (≤ 1.5 m), Jib / Crane, Steadicam / Gimbal or Handheld. Auto picks by move and mood. Impossible pairings, such as sticks on a push-in or a slider on an orbit, are switched with a note.

**Generate New Variation** reseeds a deterministic PRNG. It changes subject offsets, which third the subject sits on, light angles (±10°), dialogue stagger and crowd positions. The tone's rules stay the same.

## Camera moves

`src/engine/move.js` treats a move as a camera pose over time `t ∈ [0, 1]` with smoothstep easing (peak speed = 1.5× average). Each move is anchored to the solved hero frame: push-in, truck and pedestal **end** on it, and a pull-out **starts** on it.

| Move | What changes |
|---|---|
| Push In / Pull Out | Dolly distance; tilt re-solved each frame to hold the eyeline; focus follows the subject |
| Truck | Lateral position with no pan, producing parallax between subject and background (and an off-frame reveal at high travel) |
| Pedestal | Lens height; tilt re-solved so a low-to-high move flips the power relationship partway through |
| Rack Focus | Focus distance between two computed targets (subject ↔ second actor, watching extra, practical or background) |
| Arc / Orbit | Camera circles the subject at the hero radius and pans with the orbit, so the subject keeps their screen position while the key's angle to the lens changes. The mood decides whether it moves toward the light (opening the face) or away from it (into shadow). Sweep is trimmed to fit the walls |
| Dolly Zoom | `f(t) = f₀ · D(t)/D₀` keeps the subject the same size while the FOV and background scale change. Dolly-in/zoom-out or the reverse depending on mood, limited to a 14–135 mm lens range and to the set |
| Crane | Lens height **and** horizontal distance change together; tilt is re-solved every pose. *Down* starts high and wide and lands on the hero frame; *up* starts on the hero frame and rises away. Height is capped per location (2.45 m in a room, up to 9 m outdoors) and travel by the walls. Gear notes size the arm from the lift (jib ≤ 3 m arm, crane arm ≤ 9 m, larger = telescoping crane), add track when the base must travel, and add counterweight/safety notes above 2.6 m. Light-in-shot and boom checks run over the whole move |
| Follow | The subject walks along their facing into the hero mark at a pace set by the mood; the camera keeps its hero offset (leading if they walk toward the lens, trailing otherwise). Lights stay fixed, so the key level on the face changes by inverse-square along the walk |
| Auto (mood) | The mood weights the moves, adjusted by blocking, location and focal length; the variation seed picks one, and the odds are shown |

**Camera support wobble:** Sticks, Dolly, Slider and Jib are steady. Steadicam / Gimbal floats (±0.4° roll). Handheld adds breathing and step frequencies (±1.5° roll, ~3 cm drift). The wobble is seeded noise, so each variation is repeatable.

**Storyboard:** five panels rendered through the lens at 0, 25, 50, 75 and 100% of the move, each captioned with time, focal length, distance, lens height, face size, key level and any light conflicts. Click a panel to jump to it. Export as a standalone SVG or a 2× PNG.

The plot draws the dolly track, ghost frustums at both marks, pedestal travel and focus marks. A transport under the viewfinder plays or scrubs the move in real time. The readout compares start, now and end values (distance, height, tilt, focus, DoF, face size, negative space, background scale) and lists the gear needed. Room and alley walls limit travel, and moves that are too fast or too slow are flagged.

### Optional inputs

Beyond the controls, `compute()` accepts a few optional inputs, used by catalog entries and listed as **overrides** in the UI when active (one click clears them):

| Input | Effect |
|---|---|
| `lensHeight` | Fixes the lens height in metres (0.03–12) instead of the tone's eye-line height |
| `frameHeight` | Fixes the frame height at the subject in metres (0.2–60) instead of the tone's shot size; used for very wide shots on long lenses |
| `craneDir` | `'up'` or `'down'` for the crane move (default: from the mood) |
| `zoomDir` | `'in'` or `'out'` for the dolly zoom (default: from the mood) |

### Lights checked against the whole move

After the hero frame is solved, every fixture is projected through the real lens (height, tilt and FOV). Anything whose head or stand would be in shot is raised (overhead rigs) or cheated wider. During a move, every sampled pose is checked again. A fixture or stand that enters frame is flagged with when it happens and a fix (e.g. "boom it to 3.1 m on a C-stand arm"). The engine also flags when the camera rig passes between the key and the subject (camera shadow on the face) and when the camera crosses the 180° line. Conflicts appear as red rings on the plot and as red markers in the viewfinder at the moment they happen.

## Sound (Phase A)

`src/engine/sound.js` plans production sound for the hero frame. Levels are planning estimates from typical values, not measurements.

| Output | Model |
|---|---|
| Voice level | Set by mood (≈50 dB at 1 m for intimate, 66 dB for heroic), plus the Lombard effect: people speak up ~0.5 dB per dB of noise above 45 dBA |
| Noise floor | Location × time of day, plus point sources by inverse square: neon ballast hum, and HMI ballast fans (with the distance needed to drop them 10 dB under the floor) |
| Room | Interiors: Sabine reverb `RT60 = 0.161·V / A` from room size and surfaces (glass, floor, furnishings, cast and crew, black flags), and critical distance `0.057·√(Q·V/RT60)`. Alleys: flutter echo between parallel walls. Neon street: slap off the storefront. Field: open air |
| Boom geometry | The frame's top and bottom lines at the subject are solved through the real lens. The mic sits 15 cm outside frame. Operator positions (either side, or beside the camera) are rejected if the pole would dip into frame |
| Boom shadows | The pole's shadow from key, rim and sun is cast onto floor and walls and checked against the frame, and onto the light-to-face path. The planner picks the position that keeps it out of shot |
| Boom vs lav | Signal-to-noise at the mic (25 dB clean, 18 dB usable), staying inside critical distance indoors. Lav when the boom can't get close, with a perspective warning for wide shots |

Turn on the **sound** layer (or "plot" in the Sound section) to draw the boom operator, pole, mic pickup lobe, lav, critical-distance circle, noise-source rings and wind. Boom shadows show as red marks on the plot and in the viewfinder.

## Sound (Phase B): moves and dialogue

- **Boom through the move.** The boom is re-solved at 25 points across any camera move, against the moving frame line, pole-in-frame and shadow checks. One operator setup is chosen for the whole move: the one covering the most frames at the lowest cost. Gaps are reported as *out of reach* (cover with the lav) or *handoff* (a second operator takes over). The operator's walking distance and peak speed are reported.
- **Rig noise at the mic.** Dolly wheels and track (scaled by speed), Steadicam or handheld operator footsteps, boom operator footsteps, a walking subject (plus lav clothing rustle), zoom motor and jib. Footstep levels depend on the floor surface. Anything within 6 dB of the noise floor is flagged with a fix.
- **Sound perspective.** The change in mic distance is compared with the change in shot size. The result is *follows*, *steady* or *flat*, and flat comes with mixing advice.
- **Dialogue.** One boom swings between speakers if the mic only travels ≤ 1.6 m between lines. Otherwise the planner looks for a clean second boom position on the other side, or falls back to a lav on the second speaker.
- **UI.** A clean-margin timeline (boom vs lav, with out-of-reach, handoff and shadow bands and the playhead) in the Sound section. The live boom, operator path and mic path on the plot. Swing or second boom for dialogue. A live boom marker in the viewfinder, and 🎙 margins on storyboard frames.


## Iconic Shots Catalog

A collapsible **Catalog** panel (below the storyboard on desktop, last on phones) lists researched reconstructions of well-known shots. You can filter by decade, technique, cinematographer and mood. **Load into planner** sets every input. A banner, *Reconstruction of … — approximate; see limits*, stays up until you change any input.

The catalog is a teaching aid. **It is not a record of how the shot was lit.** The planner always solves its own rig, and each card says where that differs from the real shot.

### Data model (`src/catalog/shots.js`)

```js
{
  id, title, year, director, cinematographer, operator?,   // credits
  shot,                    // which shot, in one line
  techniques: [ ... ],     // filter tags
  why,                     // why it matters, in our own words
  documented: [ { field, value, sources: [key] } ],   // every fact has ≥ 1 source
  inputs: { ...every compute() input },               // what "Load" sets
  estimated: [ { field, value, how } ],               // planner choices + how we got them
  limits: [ ... ],         // where the reconstruction departs from reality
  confidence,              // what is documented vs inferred
}
```

Source keys resolve through the `SRC` table (`{title, url}`) in the same file. `resolve()` turns each key into a URL, adds `decade`, and builds a deduplicated `sources` list for the card.

### Accuracy rules

1. Every shot is researched before it is written. Sources must be primary or close to it: *American Cinematographer* / theasc.com, ASC or BSC material, interviews with the cinematographer or director, books, and studio or restoration notes. Wikipedia is used only to find those sources and is never cited.
2. Every documented field has at least one source URL. A detail that can't be confirmed is left out, or goes in **Estimated** with a note on how it was estimated. Gaps are not filled with confident guesses.
3. Every entry has a **Confidence** note saying what is documented and what is inferred.
4. Text and our own diagrams only. No stills, frame grabs, clips or posters. No quote longer than one short sentence, always attributed.
5. A shot that can't be sourced well enough is swapped for a better-documented one, and the swap is noted in the change log or PR.
6. When the only readable source is analysis rather than a production account (a critic's essay, another director's commentary), the entry says so and its confidence is marked **Low**.

### Moves in catalog entries

The planner solves one move per shot. Long takes that chain several rigs (crane into Steadicam, a hand-off between cranes, a camera passed from operator to operator) are reconstructed as the one segment that best represents the shot. The card's **Estimated** and **Limits** lists say which segment is shown and what is left out. This is a deliberate choice: a multi-segment engine would draw a path that looks exact when most of the geometry would still be guessed.

### Entries

25 shots, 1927–2019:

| Era | Shots |
|---|---|
| Silent | Sunrise (marsh walk), Wings (bombing run) |
| 1940s–60s | Citizen Kane (El Rancho skylight), Notorious (crane to the key), Touch of Evil (opening), Vertigo (dolly zoom), Lawrence of Arabia (mirage), I Am Cuba (rooftop to pool) |
| 1970s–80s | The Godfather (opening pull-back), Barry Lyndon (candles), Rocky (steps), Days of Heaven (magic hour), The Shining (Big Wheel), Do the Right Thing (radio booth to street) |
| 1990s | Goodfellas (Copa), Casino (count room), Boogie Nights (opening), Saving Private Ryan (dash to the shingle) |
| 2000s–10s | Oldboy (corridor fight), Children of Men (car ambush), Skyfall (Shanghai), Gravity (light box), The Revenant (camp attack), La La Land (freeway), 1917 (trench run) |

Swaps from the planning list, with reasons: *Jaws* → *Rocky* (no primary source found for the beach dolly zoom); *Russian Ark* → *Casino* and *Atonement* → *The Revenant* (no primary account of either shot could be read on the research hosts available); *Gravity* and *I Am Cuba* fill the two open places.

### Tests

Before each push:

- `npm run build`
- A Node sweep that imports the engine and runs every catalog entry plus a broad grid and random sample. Formats × moves × supports × locations × moods × blocking × time of day is about 260k combinations, plus 100k random cases with overrides. It fails on any NaN, on `undefined`/`NaN` in text, or on an exception.
- A Playwright pass against `vite preview` at 1440, 1100 and 390 px. It checks there is no horizontal scroll and no console errors, loads catalog shots, and the screenshots are reviewed by eye.
