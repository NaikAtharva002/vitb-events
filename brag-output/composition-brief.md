# VITB Events — Composition Brief (`composition-brief.md`)

## Output Specification
- **Project:** VITB Events (`vitb-events`)
- **Canvas:** `1920 × 1080` (`16:9` widescreen), `30 fps`
- **Duration:** `22.0s` (`660 frames`)
- **Root Composition ID:** `main`
- **Tone:** `cinematic` × `polished` (Apple Event × Linear product launch)
- **Voiceover:** Disabled (`--voice` not requested)

## Brand Palette & Typography Tokens
- **Midnight Background:** `#080A12`
- **Navy Elevated Surface:** `#101426`
- **Electric Blue Accent:** `#536DFF`
- **Vibrant Violet Accent:** `#9068FF`
- **Discovery Light Card:** `#FFFFFF` / `#F7F8FA` (Text `#17191F`, Blue `#315EF4`, Soft Blue `#EAF0FF`)
- **Pure White Ink:** `#FFFFFF`
- **Muted Slate Ink:** `#A9B1C7` (high-contrast AA on `#080A12` & `#101426`)
- **Verified Green:** `#22AD76`
- **Primary Display & UI Font:** `'Plus Jakarta Sans'` (bundled local `@font-face`, `400/500/700/800`)
- **Telemetry & Serial Monospace Font:** `'JetBrains Mono'` (pre-bundled in HyperFrames, `400/700`)

## Scene Timeline & Reading-Time Ledger
| Clip ID | Track | Window | Duration | Settled Hold | Headline / Key Copy | Transition In |
|---|---|---|---|---|---|---|
| `#scene-1` | `1` | `0.00s – 3.95s` | `3.95s` | `1.60s – 3.50s` (`1.90s`) | `THE CAMPUS IS ALIVE` · `YOUR CAMPUS. YOUR MOMENT. YOUR STAGE.` | Ambient iris + staged slam (`0.15s – 1.60s`) |
| `#scene-2` | `2` | `3.50s – 9.25s` | `5.75s` | `5.80s – 8.80s` (`3.00s`) | `Something is always happening.` · `samVITya'26` · `Health Hackathon 3.0` · `Tech Frenzy` | Velocity upward push + blur clear (`3.50s – 3.95s`) |
| `#scene-3` | `1` | `8.80s – 14.45s` | `5.65s` | `12.25s – 14.00s` (`1.75s`) | `Reserve Campus Pass` → `VITB-2026-SM01-10428` Digital Pass | Scale-zoom handoff (`8.80s – 9.25s`) |
| `#scene-4` | `2` | `14.00s – 18.20s` | `4.20s` | `15.40s – 17.75s` (`2.35s`) | `Got an event? Give it a stage.` · `1,480 RSVPs` · `No Venue Conflict` | Lateral whip push (`14.00s – 14.45s`) |
| `#scene-5` | `1` | `17.75s – 22.00s` | `4.25s` | `18.60s – 22.00s` (`3.40s`) | `BE THERE WHEN IT HAPPENS.` · `One Campus. Every Event. One Platform.` | Focus-zoom pullback (`17.75s – 18.20s`) |

## Audio Track Sheet (Zero Track Overlaps, Relative Paths)
- **BGM (`track 10`):** `assets/music/happy-beats-business-moves-vol-11-by-ende-dot-app.mp3` (`0.00s – 22.00s`, `data-volume="0.34"`, `data-automation` fade-in `0..0.7s` & fade-out `20.0..22.0s`)
- **SFX (`track 11..18`, clean signature 8-cue mix):**
  - `11` (`1.60s`): `assets/sfx/impact/impactSoft_medium_001.ogg` — Hero headline slam lock (`0.58`)
  - `12` (`3.55s`): `assets/sfx/impact/impactSoft_medium_004.ogg` — Scene 1→2 transition push (`0.54`)
  - `13` (`4.75s`): `assets/sfx/casino/card-slide-1.ogg` — Event showcase cards entry (`0.42`)
  - `14` (`8.85s`): `assets/sfx/impact/impactSoft_medium_002.ogg` — Scene 2→3 transition zoom (`0.52`)
  - `15` (`10.54s`): `assets/sfx/interface/click_003.ogg` — Cursor clicks `Reserve Campus Pass` (`0.72`)
  - `16` (`12.60s`): `assets/sfx/impact/impactBell_heavy_000.ogg` — Digital QR Pass lock confirmation (`0.62`)
  - `17` (`14.10s`): `assets/sfx/impact/impactSoft_medium_003.ogg` — Scene 3→4 whip push (`0.52`)
  - `18` (`18.08s`): `assets/sfx/interface/bong_001.ogg` — Brand payoff resonance (`0.50`)

## Audio-Reactive Mapping
- Pre-extract `audio-data.json` (`30 fps`, 16 bands, truncated/sampled over `22.0s`) using `hyperframes-creative/scripts/extract-audio-data.py`.
- Map smoothed **bass (`bands[0]`)** to subtle atmospheric radial spotlight scale (`1.00 .. 1.12`) and card rim glow alpha inside the persistent `#bg-stage` canvas.
- Map **mid-treble (`bands[12..14]`)** to hairline border luminosity modulation. Zero waveform/equalizer graphics.
