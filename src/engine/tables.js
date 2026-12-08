// Parameter tables. These are *coefficients* that feed the solver, not pre-written looks:
// every output (positions, ratios, Kelvin, FOV, DoF, prose) is computed from them.

export const TIMES = {
  golden: {
    label: 'Golden Hour', sunElev: 7, sunK: 3300, skyK: 7000, wb: 5600,
    sunLux: 12000, skyLux: 2500, daylight: true, sun: true,
  },
  noon: {
    label: 'High Noon', sunElev: 76, sunK: 5600, skyK: 9500, wb: 5600,
    sunLux: 100000, skyLux: 15000, daylight: true, sun: true,
  },
  blue: {
    label: 'Blue Hour', sunElev: -5, sunK: null, skyK: 12000, wb: 5600,
    sunLux: 0, skyLux: 40, daylight: false, sun: false,
  },
  midnight: {
    label: 'Midnight', sunElev: -40, sunK: null, skyK: 4100, wb: 3200,
    sunLux: 0, skyLux: 0.2, daylight: false, sun: false, night: true,
  },
  overcast: {
    label: 'Overcast', sunElev: 35, sunK: null, skyK: 6800, wb: 5600,
    sunLux: 0, skyLux: 12000, daylight: true, sun: false,
  },
};

// bounce: how much ambient fill the surroundings return (0 = black void).
// bg: depth from subject to the background plane (m).
export const ENVS = {
  interior: { label: 'Interior · Window Room', bounce: 0.38, bg: 3.2, exterior: false, ground: 'floor' },
  field: { label: 'Exterior · Open Field', bounce: 0.12, bg: 45, exterior: true, ground: 'grass' },
  alley: { label: 'Narrow Alleyway', bounce: 0.3, bg: 16, exterior: true, ground: 'asphalt' },
  studio: { label: 'Studio Void', bounce: 0.03, bg: 3.8, exterior: false, ground: 'void' },
  neon: { label: 'Neon Street', bounce: 0.26, bg: 8, exterior: true, ground: 'wet' },
};

export const BLOCKING = {
  one: { label: '1 Person' },
  two: { label: '2 People · Dialogue' },
  crowd: { label: 'Crowd / Background' },
};

// Tone coefficients.
//  stops     – base key:fill contrast in stops (2^stops = ratio)
//  soft      – desired source softness 0..1
//  keyDeg    – key azimuth off the lens axis toward the face's short side
//  faceDeg   – how far the subject's nose turns off-lens toward lead room
//  keyElev   – key elevation (deg)
//  shotH     – vertical frame height at subject (m)  → drives subject distance
//  camH      – lens height (m), eyeFrac – eye-line offset from frame centre (fraction of height, + = up)
//  xThird    – multiplier on the rule-of-thirds offset (1 = on the third)
//  sep       – dialogue separation (m), stagger – line-of-action skew (deg)
//  mired     – gel push on artificial sources (+ warmer)
//  rimK/rimStops – rim colour temp and level relative to key
export const TONES = {
  melancholy: {
    label: 'Melancholy / Sad', stops: 3.0, soft: 0.72, keyDeg: 100, faceDeg: 55, keyElev: 42,
    shotH: 1.7, camH: 1.85, eyeFrac: -0.15, xThird: 1.15, dutch: 0, sep: 1.9, stagger: 22,
    turnAway: true, mired: -28, rimK: 8000, rimStops: -1, crowd: 'away',
  },
  tense: {
    label: 'Tense / Paranoid', stops: 3.3, soft: 0.15, keyDeg: 88, faceDeg: 35, keyElev: 62,
    shotH: 0.75, camH: 1.45, eyeFrac: 0.17, xThird: 1.0, dutch: 7, sep: 1.15, stagger: 4,
    turnAway: false, mired: -14, rimK: 6500, rimStops: 0, crowd: 'watching',
  },
  romantic: {
    label: 'Romantic / Intimate', stops: 1.0, soft: 0.92, keyDeg: 38, faceDeg: 25, keyElev: 28,
    shotH: 0.5, camH: 1.6, eyeFrac: 0.17, xThird: 0.8, dutch: 0, sep: 0.5, stagger: 14,
    turnAway: false, mired: 40, rimK: 3000, rimStops: -0.5, crowd: 'oblivious',
  },
  heroic: {
    label: 'Heroic / Dominant', stops: 2.0, soft: 0.32, keyDeg: 50, faceDeg: 40, keyElev: 38,
    shotH: 1.25, camH: 0.7, eyeFrac: 0.22, xThird: 0.35, dutch: 0, sep: 1.5, stagger: 0,
    turnAway: false, mired: 18, rimK: 5600, rimStops: 1, crowd: 'toward',
  },
  lonely: {
    label: 'Detached / Lonely', stops: 2.4, soft: 0.55, keyDeg: 118, faceDeg: 78, keyElev: 24,
    shotH: 3.6, camH: 2.6, eyeFrac: -0.17, xThird: 1.3, dutch: 0, sep: 2.6, stagger: 30,
    turnAway: true, mired: -36, rimK: 9000, rimStops: -0.5, crowd: 'same-way',
  },
};

// Capture formats (what the camera records) are separate from the aspect ratio (what is
// extracted from it). Anamorphic gate width is de-squeezed, so the monitor view and all
// framing maths match what the audience sees.
// Gate sizes are camera apertures in mm (width × height, before de-squeeze). CoC scales
// roughly with frame width (0.025 mm on a 25 mm-wide 35mm frame). minFocus is a typical
// close-focus distance for lenses used on that format, not a specific lens.
// film: true marks photochemical formats (the ISO control then reads as an exposure index).
export const FORMATS = {
  s35: { label: 'Super 35', long: 'Super 35 · spherical', gate: [24.89, 18.66], squeeze: 1, coc: 0.025, minFocus: 0.45 },
  ff: { label: 'Full Frame', long: 'Full Frame · spherical', gate: [36, 24], squeeze: 1, coc: 0.03, minFocus: 0.45 },
  ana2: { label: 'Anamorphic 2×', long: 'Anamorphic 2× · S35 4-perf', gate: [21.95, 18.6], squeeze: 2, coc: 0.025, minFocus: 0.9 },
  // 35mm silent full aperture: 0.980″ × 0.735″, 4-perf, no soundtrack area (1.33).
  silent: { label: '35 Silent', long: '35mm silent · full aperture', gate: [24.89, 18.67], squeeze: 1, coc: 0.025, minFocus: 0.9, film: true },
  // Academy camera aperture: 0.864″ × 0.630″ (1.37), standardised 1932 to leave room for the optical track.
  academy: { label: 'Academy 35', long: '35mm Academy · spherical', gate: [21.95, 16.0], squeeze: 1, coc: 0.025, minFocus: 0.9, film: true },
  // VistaVision: 8-perf horizontal 35mm, 1.485″ × 0.991″ (per American Cinematographer).
  vista: { label: 'VistaVision', long: 'VistaVision · 8-perf horizontal', gate: [37.72, 25.17], squeeze: 1, coc: 0.035, minFocus: 0.9, film: true },
  // 65mm 5-perf spherical camera aperture 2.072″ × 0.906″ (Todd-AO, Super Panavision 70); 2.20 in 70mm prints.
  p65: { label: '65mm 5-perf', long: '65mm 5-perf · spherical (Super Panavision 70 / Todd-AO)', gate: [52.63, 23.01], squeeze: 1, coc: 0.05, minFocus: 1.0, film: true },
  // Ultra Panavision 70: the same 65mm 5-perf gate with a 1.25× anamorphic squeeze → 2.76.
  up70: { label: 'Ultra Panavision 70', long: 'Ultra Panavision 70 · 65mm 1.25× anamorphic', gate: [52.63, 23.01], squeeze: 1.25, coc: 0.05, minFocus: 1.2, film: true },
  // IMAX 15/70: 15-perf horizontal 65mm, camera aperture 2.772″ × 2.072″ (1.34); 1.43 projected.
  imax: { label: 'IMAX 15/70', long: 'IMAX 15/70 · 65mm 15-perf horizontal', gate: [70.41, 52.63], squeeze: 1, coc: 0.06, minFocus: 1.2, film: true },
};
export const ASPECTS = {
  '1.33:1': 4 / 3, '1.37:1': 1.375, '1.43:1': 1.43, '1.66:1': 1.66, '1.78:1': 16 / 9, '1.85:1': 1.85,
  '2.20:1': 2.2, '2.39:1': 2.39, '2.55:1': 2.55, '2.76:1': 2.76, '1:1': 1,
};
// Natural pairing: what each format is normally framed for.
export const NATIVE_ASPECT = { s35: '2.39:1', ff: '1.78:1', ana2: '2.39:1', silent: '1.33:1', academy: '1.37:1', vista: '1.85:1', p65: '2.20:1', up70: '2.76:1', imax: '1.43:1' };

// Exposure indexes. Film-era speeds sit alongside the digital base ISOs.
export const ISOS = [25, 50, 64, 100, 200, 400, 500, 800, 1600, 3200];
/**
 * A short film-stock note for an exposure index, or null when the speed reads as a digital ISO.
 * Generic classes only (no specific stock is implied) — catalog entries name documented stocks.
 */
export function stockNote(iso, format) {
  const film = FORMATS[format]?.film;
  if (!film && iso >= 800) return null;
  const cls = iso <= 32 ? 'very slow — the speed range of early panchromatic and three-strip colour work'
    : iso <= 64 ? 'slow — the range of 1930s–40s fast black-and-white negatives and slow colour stocks'
      : iso <= 125 ? 'medium — the range of 1970s colour negatives as rated'
        : iso <= 250 ? 'often a 100-speed negative pushed one stop, or a 1980s 200-speed stock'
          : iso <= 500 ? 'fast — the range of modern 400–500-speed tungsten negatives'
            : 'very fast for film — a pushed negative';
  return `EI ${iso}: ${cls}. Meter at the rated EI; a push trades grain and contrast for the extra stop.`;
}

/** The extracted frame (mm, de-squeezed) for a capture format and aspect ratio. */
export function sensorFor(format = 's35', aspect = '2.39:1') {
  const F = FORMATS[format] ?? FORMATS.s35;
  const a = ASPECTS[aspect] ?? 2.39;
  const W = F.gate[0] * F.squeeze, H = F.gate[1];
  const [w, h] = a >= W / H ? [W, W / a] : [H * a, H];
  const native = Math.abs(a - W / H) < 0.05;
  return {
    w, h, ratio: a, squeeze: F.squeeze, coc: F.coc, minFocus: F.minFocus, format,
    label: `${F.long} · ${aspect}${native ? '' : a >= W / H ? ' (top/bottom crop)' : ' (side crop)'}`,
  };
}

export const APERTURES = [0.7, 0.95, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 22];

export const NEON = { a: '#ff2fa8', b: '#22e4ff' };
