// Catalog of iconic shots, loaded into the planner as approximate reconstructions.
//
// Accuracy rules (see README → Catalog):
//  · `documented` holds only what a cited source states. Every item names ≥ 1 source.
//  · Anything the planner needs but no source states goes in `estimated`, with how it was chosen.
//  · `limits` says what the reconstruction cannot show. `confidence` separates the two in prose.
//  · Text is our own words; quotes are one short sentence at most, attributed.
//  · No stills, frame grabs, clips or posters — text and the planner's own diagrams only.
//
// Sources are referenced by key so each URL is written once; `sources` on each entry is
// derived (deduplicated) from the keys its documented fields use, plus any `extraSources`.

const SRC = {
  ascSunrise: { title: 'Néstor Almendros, ASC on Sunrise; restoration notes — American Cinematographer', url: 'https://theasc.com/article/sunrise-almendros/' },
  ascStruss: { title: 'Aces of the Camera: Karl Struss, ASC — American Cinematographer', url: 'https://theasc.com/article/aces-of-the-camera-karl-struss-asc/' },
  ascKane: { title: 'Gregg Toland, “Realism for Citizen Kane” (AC, Feb. 1941) — American Cinematographer', url: 'https://theasc.com/article/realism-for-citizen-kane/' },
  ascToland: { title: 'Gregg Toland, ASC — An Enduring Legacy — American Cinematographer', url: 'https://theasc.com/article/gregg-toland-asc-an-enduring-legacy/' },
  bfiKane: { title: '20 inspired visual moments in Citizen Kane — BFI', url: 'https://www.bfi.org.uk/features/20-inspired-visual-moments-citizen-kane' },
  ascNotorious: { title: 'Wrap Shot: Notorious — American Cinematographer', url: 'https://theasc.com/article/wrap-shot-notorious/' },
  bfiNotorious: { title: 'Notorious at 70 — BFI', url: 'https://www.bfi.org.uk/features/notorious-70th-anniversary' },
  ascTouch: { title: 'A Cop Gone Wrong: Touch of Evil — American Cinematographer', url: 'https://theasc.com/article/cop-gone-wrong-touch-of-evil/' },
  ascVertigo: { title: 'Flashback: Vertigo — American Cinematographer', url: 'https://theasc.com/article/flashback-vertigo/' },
  pvMirage: { title: 'Celebrating 70 Years of Optical Innovation — Panavision', url: 'https://www.panavision.com/highlights/highlights-detail/celebrating-70-years-of-optical-innovation' },
  ascPv70: { title: 'Panavision at 70 — American Cinematographer', url: 'https://theasc.com/article/panavision-at-70/' },
  in70Samuelson: { title: 'David Samuelson: A Lifetime with the Movies — in70mm.com', url: 'https://in70mm.com/news/2015/samuelson/index.htm' },
  ascLyndon: { title: 'Flashback: Barry Lyndon (John Alcott interview; Ed DiGiulio on the f/0.7 lenses) — American Cinematographer', url: 'https://theasc.com/article/flashback-barry-lyndon/' },
  ascRocky: { title: 'James Crabe, “The Photography of Rocky” — American Cinematographer', url: 'https://theasc.com/article/the-photography-of-rocky/' },
  ascShiningBrown: { title: 'Garrett Brown, “The Steadicam and The Shining Revisited” — American Cinematographer', url: 'https://theasc.com/article/steadicam-shining-revisited/' },
  ascShiningAlcott: { title: 'John Alcott, “Photographing Stanley Kubrick’s The Shining” — American Cinematographer', url: 'https://theasc.com/article/flashback-the-shining/' },
  ascBallhaus: { title: 'In Memoriam: Michael Ballhaus, ASC, BVK — American Cinematographer', url: 'https://theasc.com/news/in-memoriam-michael-ballhaus-asc-1935-2017/' },
};

const RAW = [
  {
    id: 'sunrise-marsh',
    title: 'Sunrise: A Song of Two Humans',
    shot: 'The walk through the marsh',
    year: 1927,
    director: 'F. W. Murnau',
    cinematographer: 'Charles Rosher, Karl Struss',
    techniques: ['tracking', 'suspended rig', 'night', 'studio set'],
    why: 'The camera travels with the man through reeds and branches as one continuous move, at a time when most scenes were built from cuts. It shows a silent studio camera behaving like a character rather than a viewpoint.',
    documented: [
      { field: 'Move', value: 'One continuous move that follows the man through the trees and weeds of the marsh (Almendros: “The camera is him”).', sources: ['ascSunrise'] },
      { field: 'Rig', value: 'Almendros reports, from period trade articles, a camera suspended from a track in the studio ceiling rather than a floor dolly or crane.', sources: ['ascSunrise'] },
      { field: 'Set', value: 'Shot on an indoor set, with the moonlight effect from a built set, an artificial moon reflected in real water, and a strong backlight above the actors.', sources: ['ascSunrise'] },
      { field: 'Atmosphere', value: 'Smoke or fog in the swamp scene.', sources: ['ascSunrise'] },
      { field: 'Credits', value: 'Rosher and Struss shared the first Academy Award for cinematography for the film.', sources: ['ascStruss'] },
      { field: 'Restoration', value: 'In the Fox / Academy / BFI restoration the swamp tracking shot was taken from Fox’s fine-grain master, where it plays longer than in the 1936 print.', sources: ['ascSunrise'] },
    ],
    inputs: {
      time: 'midnight', env: 'field', blocking: 'one', tone: 'tense', focal: 35, aperture: 2.8, format: 'silent', aspect: '1.33:1',
      iso: 25, shutter: 180, seed: 3, move: 'follow', moveAmt: 0.9, moveDur: 16, support: 'dolly',
    },
    estimated: [
      { field: 'Lens', value: '35mm', how: 'Not documented. A moderate wide that keeps the figure and the reeds together; chosen to match the framing, not a known lens.' },
      { field: 'Aperture & speed', value: 'f/2.8 at EI 25', how: 'Not documented. EI 25 sits in the range of late-1920s panchromatic negative; f/2.8 is a typical wide-open stop for lenses of the period.' },
      { field: 'Shutter / frame rate', value: '180° at 24 fps', how: 'The planner assumes 24 fps. Silent-era cameras, including hand-cranked ones, ran at varying speeds.' },
      { field: 'Rig', value: 'Dolly', how: 'The planner has no suspended-track support; a tracked dolly gives the same steady, fixed-path motion.' },
      { field: 'Light levels', value: 'Planner moonlight key', how: 'Computed from the exposure settings; the real set used arc and incandescent units, which are not documented in detail here.' },
    ],
    limits: [
      'The marsh was an indoor set; the planner draws it as an open field at night.',
      'The real camera hung from an overhead track; the plot shows a floor dolly path instead.',
      'The city woman waiting at the end of the walk is not modelled.',
    ],
    confidence: 'Documented: one continuous move, indoor set, moon effect, ceiling-suspended camera (reported second-hand by Almendros from old trade articles). Inferred: every number in the planner — lens, stop, speed, distances and light levels.',
  },
  {
    id: 'kane-el-rancho',
    title: 'Citizen Kane',
    shot: 'Through the El Rancho skylight',
    year: 1941,
    director: 'Orson Welles',
    cinematographer: 'Gregg Toland',
    techniques: ['crane', 'deep focus', 'hidden transition', 'night'],
    why: 'The camera seems to pass through a rain-streaked skylight into the nightclub, a continuous descent built from a model roof and a hidden transition. It sits inside a film whose stopped-down, deep-focus photography changed how interiors were shot.',
    documented: [
      { field: 'Move', value: 'The camera tilts down to a rain-soaked skylight with Susan visible below; a lightning flash covers a quick dissolve before the camera continues down into the room.', sources: ['bfiKane'] },
      { field: 'Stock', value: 'Kodak Super-XX (the ASC’s editor’s note gives a 1940 Weston meter rating of 64).', sources: ['ascKane'] },
      { field: 'Aperture', value: 'Nearly all interiors at f/8 or smaller; some at f/11 and one at f/16.', sources: ['ascKane'] },
      { field: 'Lenses', value: 'Wide-angle lenses down to 24mm; lenses treated with Vard “Opticote” coating.', sources: ['ascKane'] },
      { field: 'Sets & lighting', value: 'Most sets had low muslin ceilings and were lit from the floor, with considerable use of arc broadsides; some scenes used only five or six units.', sources: ['ascKane'] },
      { field: 'Camera', value: 'Mitchell camera.', sources: ['ascToland'] },
    ],
    inputs: {
      time: 'midnight', env: 'studio', blocking: 'one', tone: 'lonely', focal: 24, aperture: 8, format: 'academy', aspect: '1.37:1',
      iso: 64, shutter: 180, seed: 2, move: 'crane', craneDir: 'down', moveAmt: 1, moveDur: 10, support: 'jib',
    },
    estimated: [
      { field: 'Lens for this shot', value: '24mm', how: 'Toland documents 24mm as the widest lens used on the film, not on this shot. Chosen to match the wide room view at the end of the move.' },
      { field: 'Aspect', value: '1.37:1 Academy', how: 'The studio standard for 35mm sound features of the period; not stated in the sources above.' },
      { field: 'Exposure', value: 'Key ≈ 12,000 lx (~1,100 fc)', how: 'The planner’s own arithmetic for f/8 at EI 64 and 1/48 s. It shows why stopping down needed so much light; it is not a measured level.' },
      { field: 'Crane heights & travel', value: 'Planner crane range', how: 'Not documented. The planner descends from about 6.5 m to the subject’s eyeline.' },
    ],
    limits: [
      'The model rooftop, the rain and the lightning-covered dissolve are not modelled; the planner shows one continuous crane descent.',
      'The nightclub set is drawn as a studio void, which gives the crane headroom but loses the room’s walls and bounce.',
      'Susan sits at a table in the film; the planner frames a standing figure.',
    ],
    confidence: 'Documented: the move and its hidden transition (BFI), the stock, stops, coated lenses and ceilinged-set lighting for the film as a whole (Toland in AC). Inferred: the lens and stop for this particular shot, crane geometry, and light levels.',
  },
  {
    id: 'notorious-key',
    title: 'Notorious',
    shot: 'Crane down to the key',
    year: 1946,
    director: 'Alfred Hitchcock',
    cinematographer: 'Ted Tetzlaff',
    techniques: ['crane', 'reveal', 'night', 'party'],
    why: 'A single move travels from a high view of the whole party to the small key hidden in Alicia’s hand, so the suspense is set up without a cut. The move tells the audience what matters in a crowded room.',
    documented: [
      { field: 'Move', value: 'The camera drops from an extreme high angle on the room to a close-up of the prop key in Bergman’s left hand.', sources: ['ascNotorious'] },
      { field: 'Rig', value: 'A towering camera platform that worked, in the ASC’s words, “effectively an elevator”.', sources: ['ascNotorious'] },
      { field: 'Path', value: 'Starts wide on guests arriving at the party and swoops down from the grand staircase.', sources: ['bfiNotorious'] },
      { field: 'Credits', value: 'Director of photography Ted Tetzlaff; this was his last film as a cinematographer.', sources: ['ascNotorious'] },
    ],
    inputs: {
      time: 'midnight', env: 'studio', blocking: 'crowd', tone: 'tense', focal: 40, aperture: 2.8, format: 'academy', aspect: '1.37:1',
      iso: 64, shutter: 180, seed: 4, move: 'crane', craneDir: 'down', moveAmt: 1, moveDur: 12, support: 'jib',
    },
    estimated: [
      { field: 'Lens', value: '40mm', how: 'Not documented. A normal lens that can hold both the wide start and a close end frame.' },
      { field: 'Aperture & speed', value: 'f/2.8 at EI 64', how: 'Not documented. EI 64 matches the fast black-and-white negatives of the 1940s; f/2.8 is a typical interior stop for the period.' },
      { field: 'Aspect', value: '1.37:1 Academy', how: 'Studio standard of the period; not stated in the sources above.' },
      { field: 'Duration', value: '12 s', how: 'Not documented in the sources read for this entry.' },
    ],
    limits: [
      'The shot ends on a close insert of a hand and key; the planner always ends on a figure, so the last frame is wider than the real one.',
      'The hall and staircase are drawn as a studio void with a crowd; the stairs are not modelled.',
      'The crane height is capped at the planner’s 7 m studio limit; the real start may have been higher.',
    ],
    confidence: 'Documented: the move’s start and end, the elevator-like platform, and the cinematographer. Inferred: lens, stop, speed, duration, heights and light levels.',
  },
  {
    id: 'touch-of-evil-opening',
    title: 'Touch of Evil',
    shot: 'Opening crane long take',
    year: 1958,
    director: 'Orson Welles',
    cinematographer: 'Russell Metty',
    operator: 'Philip H. Lathrop',
    techniques: ['crane', 'long take', 'night exterior', 'dialogue'],
    why: 'About three minutes of continuous crane movement set a ticking bomb in motion and carry the audience along a whole street of the border town before the cut. It is one of the most studied long takes in film.',
    documented: [
      { field: 'Length', value: 'An unbroken crane shot of about 3¼ minutes.', sources: ['ascTouch'] },
      { field: 'Path', value: 'Opens on a close-up of a time bomb being set, rises, follows the car around the block, races ahead and swoops to eye level, then picks up Vargas and Susan walking to the border checkpoint; the first cut is to the explosion.', sources: ['ascTouch'] },
      { field: 'Operator', value: 'Metty credited much of the shot to camera operator Philip H. Lathrop.', sources: ['ascTouch'] },
      { field: 'Location & light', value: 'Shot on location in Venice, California, night-for-night and elaborately night-lit.', sources: ['ascTouch'] },
      { field: 'Restoration', value: 'The restoration that followed Welles’s memo removed the credits that had been superimposed on the shot.', sources: ['ascTouch'] },
    ],
    inputs: {
      time: 'midnight', env: 'neon', blocking: 'two', tone: 'tense', focal: 24, aperture: 2.8, format: 'academy', aspect: '1.85:1',
      iso: 200, shutter: 180, seed: 5, move: 'crane', craneDir: 'down', moveAmt: 1, moveDur: 20, support: 'jib',
    },
    estimated: [
      { field: 'Crane', value: 'Make and arm length not stated', how: 'Published accounts disagree on the crane’s make and arm length, and the ASC article cited here names no crane, so none is listed as documented. The planner sizes the arm from the move.' },
      { field: 'Lens', value: '24mm', how: 'Not documented. A wide lens matching the street-wide framing.' },
      { field: 'Speed & stop', value: 'EI 200, f/2.8', how: 'Not documented. A fast late-1950s black-and-white negative at a wide stop for night exteriors.' },
      { field: 'Aspect', value: '1.85:1', how: 'Assumed for a 1958 US release; not stated in the sources above.' },
      { field: 'Segment', value: '20 s of the 3¼ minutes', how: 'The planner reconstructs one beat: the crane descending to the couple at eye level.' },
    ],
    limits: [
      'The 3¼-minute path (bomb, car, street, checkpoint) is condensed into one crane-down beat onto the couple.',
      'The street is the planner’s neon street; the film is black and white, so the neon gel colours do not apply.',
      'The car and the explosion are not modelled.',
    ],
    confidence: 'Documented: duration, path, operator credit, location and night-for-night lighting (ASC). Disputed and left out: crane make and arm length. Inferred: lens, stop, speed, aspect and all distances.',
  },
  {
    id: 'vertigo-dolly-zoom',
    title: 'Vertigo',
    shot: 'The dolly zoom',
    year: 1958,
    director: 'Alfred Hitchcock',
    cinematographer: 'Robert Burks',
    techniques: ['dolly zoom', 'POV', 'miniature'],
    why: 'Zooming in one direction while dollying in the other keeps the subject the same size while the space behind stretches or collapses. The film made this the screen’s shorthand for vertigo and dread.',
    documented: [
      { field: 'Technique', value: 'Scottie’s first attack of vertigo is his point of view down toward an alley, done in camera by zooming forward while dollying back.', sources: ['ascVertigo'] },
      { field: 'Stairwell version', value: 'The bell-tower stair POV used the same zoom-dolly effect on a scale model of the set, laid on its side, instead of rigging the full-size tower.', sources: ['ascVertigo'] },
      { field: 'Format', value: 'VistaVision: 8-perf horizontal 35mm, frame 1.485″ × 0.991″, on Mitchell-built cameras.', sources: ['ascVertigo'] },
      { field: 'Lenses', value: 'Most scenes on 50mm, with occasional 40mm and 35mm.', sources: ['ascVertigo'] },
      { field: 'Set', value: 'The full-size tower stairwell, 70 ft high, was built on Paramount Stage 5.', sources: ['ascVertigo'] },
    ],
    inputs: {
      time: 'overcast', env: 'interior', blocking: 'one', tone: 'tense', focal: 50, aperture: 4, format: 'vista', aspect: '1.85:1',
      iso: 50, shutter: 180, seed: 1, move: 'zoom', zoomDir: 'out', moveAmt: 0.7, moveDur: 3, support: 'dolly',
    },
    estimated: [
      { field: 'Who devised it', value: 'Not listed as documented', how: 'Popular accounts credit second-unit cameraman Irmin Roberts. The ASC piece names Roberts among the second-unit cameramen but does not tie him to this effect.' },
      { field: 'Focal range', value: 'Zoom ending on 50mm', how: 'The 50mm end matches the film’s documented main focal length; the zoom range is the planner’s, not the real lens.' },
      { field: 'Speed & stop', value: 'EI 50, f/4', how: 'Not documented. A slow 1950s colour negative at a stop that holds the subject.' },
      { field: 'Aspect', value: '1.85:1', how: 'The ASC notes ratios from 1.33 to 2:1 could be extracted from VistaVision; the release ratio is assumed.' },
      { field: 'Duration', value: '3 s', how: 'Not documented; the real effect is brief.' },
    ],
    limits: [
      'Both documented versions are point-of-view shots down a drop. The planner can only frame a person, so it shows the same optics on a subject in a room.',
      'The miniature stairwell and the alley geometry are not modelled.',
    ],
    confidence: 'Documented: the technique (zoom forward, dolly back), the model stairwell, VistaVision and the film’s usual lenses (ASC). Not settled here: who devised it. Inferred: zoom range, stop, speed and timing.',
  },
  {
    id: 'lawrence-mirage',
    title: 'Lawrence of Arabia',
    shot: 'Ali emerges from the mirage',
    year: 1962,
    director: 'David Lean',
    cinematographer: 'Freddie Young',
    techniques: ['long lens', 'long take', 'desert', 'static'],
    why: 'A figure appears out of the heat shimmer and takes a long time to arrive, using a very long lens to bring a distant mirage close. Panavision built a lens for this one shot.',
    documented: [
      { field: 'Lens', value: 'A custom Panavision Sphero Panatar “mirage lens”, made for this single shot of Ali appearing on camelback out of the desert haze.', sources: ['pvMirage', 'ascPv70'] },
      { field: 'Lens series', value: 'Panavision lists Lawrence of Arabia among the credits of its Super Panavision spherical lenses for 65mm.', sources: ['pvMirage'] },
      { field: 'Shot', value: 'Described by Panavision as a long take.', sources: ['pvMirage'] },
      { field: 'Dissent', value: 'Panavision’s David Samuelson recalled the shot being made on a 9-inch Dallmeyer lens rather than a Panavision lens.', sources: ['in70Samuelson'] },
    ],
    inputs: {
      time: 'noon', env: 'field', blocking: 'one', tone: 'heroic', focal: 480, aperture: 8, format: 'p65', aspect: '2.20:1',
      iso: 50, shutter: 180, seed: 1, frameHeight: 8, move: 'static', moveAmt: 0.6, moveDur: null, support: 'tripod',
    },
    estimated: [
      { field: 'Focal length', value: '480mm', how: 'Disputed: figures of 482mm and 500mm are widely repeated, and Samuelson names a 9-inch (≈ 230mm) Dallmeyer. 480mm sits at the commonly cited end; treat it as approximate.' },
      { field: 'Format', value: '65mm 5-perf spherical, 2.20:1', how: 'From the Super Panavision lens credit; 2.20 is the 70mm print ratio.' },
      { field: 'Speed & stop', value: 'EI 50, f/8', how: 'Not documented. A slow early-1960s colour negative in hard desert sun.' },
      { field: 'Shot size & distance', value: 'Frame ≈ 8 m tall at the rider → ≈ 155 m away', how: 'The frame height is chosen for a small figure in the haze; the planner then solves the distance from the lens. In the film the rider starts much further away and closes in.' },
      { field: 'Mood', value: 'Heroic (raw hard sun)', how: 'Picks the planner’s unsilked noon sun; the softer moods would put a silk over the subject, which does not fit open desert.' },
    ],
    limits: [
      'The rider approaches over a long distance; the planner holds one static frame on the figure.',
      'Heat shimmer, the camel and the desert scale are not modelled; the field stands in for the desert.',
      'Exact focal length is disputed (see Estimated).',
    ],
    confidence: 'Documented: a custom very long lens made for this shot, the 65mm spherical lens series, and a published dissent about the lens. Inferred: focal length, stop, speed and distance.',
  },
  {
    id: 'barry-lyndon-candles',
    title: 'Barry Lyndon',
    shot: 'Scenes lit by candlelight',
    year: 1975,
    director: 'Stanley Kubrick',
    cinematographer: 'John Alcott',
    techniques: ['available light', 'ultra-fast lens', 'static', 'night interior'],
    why: 'The candlelit interiors were exposed on the candles alone, using a 50mm f/0.7 lens adapted from still photography. The result has a period look that added lighting would have flattened.',
    documented: [
      { field: 'Lens', value: 'Zeiss 50mm f/0.7 still lenses (three obtained), mounted on a non-reflex Mitchell BNC rebuilt by Ed DiGiulio, since the rear element sat about 4 mm from the film.', sources: ['ascLyndon'] },
      { field: 'Wider lens', value: 'A Kollmorgen projection adapter on a second 50mm gave an effective 36.5mm at f/0.7; the 50mm covered virtually all medium and close shots.', sources: ['ascLyndon'] },
      { field: 'Light', value: 'Lit entirely by candles (70-candle chandeliers plus table candelabra), with metal reflectors above the chandeliers; about three foot-candles was the key.', sources: ['ascLyndon'] },
      { field: 'Stock & processing', value: 'Eastman 5254 negative, with the whole picture forced one stop in development.', sources: ['ascLyndon'] },
      { field: 'Focus', value: 'The focus puller (Doug Milsome) tracked distances with a video camera placed at 90° to the film camera and a grid on its monitor.', sources: ['ascLyndon'] },
      { field: 'Close focus', value: 'The focus scale stopped at about 5 ft.', sources: ['ascLyndon'] },
    ],
    inputs: {
      time: 'midnight', env: 'interior', blocking: 'two', tone: 'romantic', focal: 50, aperture: 0.7, format: 'academy', aspect: '1.66:1',
      iso: 200, shutter: 180, seed: 2, move: 'static', moveAmt: 0.6, moveDur: null, support: 'tripod',
    },
    estimated: [
      { field: 'Exposure index', value: 'EI 200', how: 'The one-stop push is documented; a base rating of 100 for 5254 is assumed, not taken from the sources above.' },
      { field: 'Key level', value: '≈ 29 lx (~2.7 fc)', how: 'The planner’s own result for f/0.7, EI 200, 180° at 24 fps. It lands close to the documented ~3 fc, which supports the EI assumption.' },
      { field: 'Aspect', value: '1.66:1', how: 'Not stated in the sources above; assumed for the release.' },
      { field: 'Shutter', value: '180°', how: 'Not documented.' },
    ],
    limits: [
      'The planner always rigs a key fixture; here the documented key was the candles themselves, so read the plot’s key as “where the candle light comes from”.',
      'Chandeliers are drawn as the planner’s practical lamps.',
      'The film’s 5 ft focus limit is tighter than the format’s default close-focus check.',
    ],
    confidence: 'Documented in detail (Alcott and DiGiulio in AC): lenses, adapter, camera, candle-only lighting, key level, stock, push and focus method. Inferred: EI, shutter, aspect and all positions.',
  },
  {
    id: 'rocky-steps',
    title: 'Rocky',
    shot: 'Running the steps (Steadicam)',
    year: 1976,
    director: 'John G. Avildsen',
    cinematographer: 'James Crabe',
    operator: 'Garrett Brown (Steadicam)',
    techniques: ['Steadicam', 'follow', 'exterior', 'early Steadicam'],
    why: 'One of the first features to use the Steadicam: the operator runs the steps with the fighter, giving a stable moving shot that dolly track could not lay. It made the rig famous.',
    documented: [
      { field: 'Rig & move', value: 'Garrett Brown ran up and down the steps with Rocky on his Steadicam and made a 360-degree move.', sources: ['ascRocky'] },
      { field: 'Steadicam use', value: 'Crabe says Brown’s Steadicam footage was the only substantial handheld footage in the picture.', sources: ['ascRocky'] },
      { field: 'Stock', value: 'Eastman 5247 negative throughout; interiors pushed one stop.', sources: ['ascRocky'] },
      { field: 'Production', value: 'About eight days were shot in Philadelphia before Crabe joined; most of the film was shot in Los Angeles.', sources: ['ascRocky'] },
    ],
    inputs: {
      time: 'golden', env: 'field', blocking: 'one', tone: 'heroic', focal: 25, aperture: 4, format: 'academy', aspect: '1.85:1',
      iso: 100, shutter: 180, seed: 1, move: 'follow', moveAmt: 1, moveDur: 12, support: 'steadicam',
    },
    estimated: [
      { field: 'Time of day', value: 'Golden hour', how: 'Not documented in the source; chosen for the low sun of an early-morning run.' },
      { field: 'Lens & stop', value: '25mm, f/4', how: 'Not documented for this shot.' },
      { field: 'Exposure index', value: 'EI 100', how: 'Assumed rating for 5247 as an unpushed exterior; not stated in the source.' },
      { field: 'Pace', value: 'Heroic walk pace', how: 'The planner moves the subject at about 1.25 m/s; a run up steps is faster and climbs.' },
    ],
    limits: [
      'The climb is not modelled: the planner’s ground is flat.',
      'The 360° move at the top is not part of this reconstruction.',
      'Crabe’s article calls them the steps “of the library”; the exact location and which unit shot the run are not established by the source.',
    ],
    confidence: 'Documented: Brown on Steadicam running the steps and circling 360°, the stock, and the production split (Crabe in AC). Inferred: time of day, lens, stop, EI, pace and distances.',
  },
  {
    id: 'shining-big-wheel',
    title: 'The Shining',
    shot: 'Danny on the Big Wheel',
    year: 1980,
    director: 'Stanley Kubrick',
    cinematographer: 'John Alcott',
    operator: 'Garrett Brown (Steadicam)',
    techniques: ['Steadicam', 'low mode', 'follow', 'interior'],
    why: 'A floor-level Steadicam glides after a child pedalling through hotel corridors, and the sound jumps from wood to carpet. Inventing a low mode for the rig made the shot possible.',
    documented: [
      { field: 'Move', value: 'Tracks Danny pedalling at speed through corridor after corridor on his plastic Big Wheel, just behind or ahead of the bike.', sources: ['ascShiningBrown'] },
      { field: 'Rig', value: 'Steadicam arm mounted on a modified wheelchair (first built for A Clockwork Orange) pushed by grips; on foot Brown could not get the lens much below 18″.', sources: ['ascShiningBrown', 'ascShiningAlcott'] },
      { field: 'Lens height', value: 'With the camera underslung, the lens could fly as low as 1″ above the floor.', sources: ['ascShiningBrown'] },
      { field: 'Camera', value: 'Arriflex 35BL on the Steadicam.', sources: ['ascShiningBrown', 'ascShiningAlcott'] },
      { field: 'Lenses', value: 'Kubrick favoured wide lenses on the constricted sets, particularly the Cooke 18mm.', sources: ['ascShiningBrown'] },
      { field: 'Lighting & stop', value: 'Lit largely by practicals built into the sets; normal development throughout, mostly at T/2.8 to T/4.', sources: ['ascShiningAlcott'] },
      { field: 'Sound', value: 'The wheels are loud on wooden floors and silent on carpet.', sources: ['ascShiningBrown'] },
    ],
    inputs: {
      time: 'overcast', env: 'interior', blocking: 'one', tone: 'tense', focal: 18, aperture: 2.8, format: 'academy', aspect: '1.85:1',
      iso: 100, shutter: 180, seed: 2, lensHeight: 0.15, move: 'follow', moveAmt: 1, moveDur: 15, support: 'steadicam',
    },
    estimated: [
      { field: 'Lens for this shot', value: '18mm', how: 'The Cooke 18mm is documented as Kubrick’s preferred wide lens in tight sets, not specifically for this shot.' },
      { field: 'Lens height', value: '0.15 m', how: 'Within the documented range (down to 1″); chosen as a typical low-mode height behind a child’s bike.' },
      { field: 'Exposure index', value: 'EI 100', how: 'The stock is not named in the sources above; normal development is documented.' },
      { field: 'Speed', value: 'Planner tense pace (~1.4 m/s)', how: 'Brown describes high speed; no figure is given.' },
    ],
    limits: [
      'The corridors are drawn as one interior room, so the turns between corridors are not modelled.',
      'The planner’s subject is an adult on foot; Danny is a child on a tricycle, so eye heights are higher than in the film.',
      'The wheelchair rig is shown as a Steadicam operator on foot.',
    ],
    confidence: 'Documented in detail by the operator and the cinematographer (AC, 1980; revised 2022): rig, lens height range, camera, lighting approach and stops. Inferred: exact lens, height, speed and EI.',
  },
  {
    id: 'goodfellas-copa',
    title: 'Goodfellas',
    shot: 'Into the Copacabana',
    year: 1990,
    director: 'Martin Scorsese',
    cinematographer: 'Michael Ballhaus',
    operator: 'Larry McConkey (Steadicam)',
    techniques: ['Steadicam', 'long take', 'follow', 'night interior'],
    why: 'A three-minute Steadicam walk through the back way into a nightclub shows Henry’s status without a line of dialogue. It became a model for the long Steadicam entrance.',
    documented: [
      { field: 'Length & rig', value: 'A three-minute Steadicam shot following Henry and Karen into the Copacabana.', sources: ['ascBallhaus'] },
      { field: 'Path', value: 'Across a street, in through a side door, down a winding hallway, through the kitchen and out into the main room to a table at the front.', sources: ['ascBallhaus'] },
      { field: 'Crew', value: 'Ballhaus worked out the timing with Steadicam operator Larry McConkey and assistant director Joe Reidy.', sources: ['ascBallhaus'] },
      { field: 'Takes', value: 'Scorsese said it took “12 takes or so” (other published accounts say eight).', sources: ['ascBallhaus'] },
      { field: 'Film’s visual approach', value: 'Ballhaus described extremes of wide (18–28mm) and long (50–85mm) lenses, and harsh, direct light with a lot of darkness.', sources: ['ascBallhaus'] },
    ],
    inputs: {
      time: 'midnight', env: 'interior', blocking: 'two', tone: 'romantic', focal: 24, aperture: 2.8, format: 'academy', aspect: '1.85:1',
      iso: 500, shutter: 180, seed: 3, move: 'follow', moveAmt: 1, moveDur: 20, support: 'steadicam',
    },
    estimated: [
      { field: 'Lens', value: '24mm', how: 'Within the wide range Ballhaus describes for the film; not documented for this shot.' },
      { field: 'Speed & stop', value: 'EI 500, f/2.8', how: 'Not documented. A fast 1990 tungsten negative at a typical night-interior stop.' },
      { field: 'Segment', value: '20 s of about 3 minutes', how: 'The planner reconstructs one beat: the couple walking into the room.' },
    ],
    limits: [
      'The street, hallway, kitchen and club are condensed into one interior room.',
      'Staff, the stage and the table being set are not modelled.',
      'The planner treats the couple as a dialogue pair walking together; Karen is not given her own path.',
    ],
    confidence: 'Documented (ASC, from Ballhaus and Scorsese): length, path, rig, crew and takes (with a noted discrepancy). Inferred: lens, stop, EI and all distances.',
  },
];

function resolve(entry) {
  const keys = new Set();
  const documented = entry.documented.map((d) => {
    d.sources.forEach((k) => keys.add(k));
    return { ...d, sources: d.sources.map((k) => SRC[k].url) };
  });
  (entry.extraSources ?? []).forEach((k) => keys.add(k));
  const decade = Math.floor(entry.year / 10) * 10;
  return { ...entry, decade, documented, sources: [...keys].map((k) => SRC[k]) };
}

export const SHOTS = RAW.map(resolve);
export const SOURCES = SRC;
