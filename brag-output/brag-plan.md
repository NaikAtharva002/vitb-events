# VITB Events — Launch Video Plan (`brag-plan.md`)

## 1. Codebase Inspection Rubric

1. **What is this project?**
   **VITB Events** (`C:\Users\athar\.gemini\antigravity\scratch\vitb-events`) — an Apple-inspired university event discovery, instant digital ticketing, club publishing, and campus-wide venue calendar platform for VIT Bhopal.
2. **Who is it for and what core flows exist?**
   - **Students:** Discover curated campus events, filter by category/date, inspect schedules & speakers, click to register instantly, and claim an Apple Wallet-style **VITB Digital Event Pass** with QR gate check-in.
   - **Clubs & Organizers:** Publish events through a 5-step creation wizard, track live RSVP velocity, and verify student QR passes at the gate (`Got an event? Give it a stage.`).
   - **Campus Administration:** Monitor pending club submissions, inspect multi-venue Campus Calendar timelines with automatic overlap detection, and review attendance metrics.
3. **Brand visual identity (from `src/index.css` & `src/data/landingShowcase.ts`):**
   - **Midnight Launch Theme:** Canvas `#080A12`, Elevated Navy `#101426`, Primary Electric Blue `#536DFF`, Vibrant Violet `#9068FF`, Pure White `#FFFFFF`, Cool Slate Secondary `#A9B1C7` / `#A2AAC2`, Success `#22AD76`, Warning `#EB9E34`.
   - **Apple-Minimalist Discovery / Pass Surface Accent:** Clean Light Surface `#FFFFFF` / `#F7F8FA`, Primary Text `#17191F`, Blue Accent `#315EF4`, Soft Blue `#EAF0FF`.
   - **Typography:** Display & UI `Plus Jakarta Sans` (local `@font-face` bundled, `Montserrat` fallback) + Technical Telemetry / Pass Serials `JetBrains Mono`.
4. **Authentic verbatim strings from the codebase:**
   - Status pill: `THE CAMPUS IS ALIVE`
   - Hero headline: `YOUR CAMPUS.` / `YOUR MOMENT.` / `YOUR STAGE.`
   - Hero subtitle: `Every event, every experience, every opportunity.`
   - Event showcase headline: `Something is always happening.`
   - Club Command Center headline: `Got an event? Give it a stage.`
   - Calendar preview headline: `Your weekend, figured out.`
   - Final payoff: `BE THERE WHEN IT HAPPENS.` · `One Campus. Every Event. One Platform.`
   - Real pass serial: `VITB-2026-SM01-10428`
5. **Authentic Nov–Dec 2026 campus catalog events featured:**
   - **samVITya'26** — *Three-Day Tech Carnival* · Dec 4–6 · `Main Amphitheatre` · Tejash Band Sufi Night, Striver, Love Babbar, CIPHERX, LashCurry
   - **Tech Frenzy (Expo)** — *Kickoff Expo* · Today, 5:30 PM · `AB2 Parking Area` · Open Access
   - **Health Hackathon 3.0** — *VIT Bhopal × Johns Hopkins University* · Idea deadline Nov 30 · 24-Hr Sprint
   - **Mini Education Fair (USA)** — *International Relations Office* · Auditorium, AB1 · 10:00 AM – 4:00 PM
6. **Local photographic assets (`public/images/`):**
   - `landing-hero-stage.jpg` (Main festival stage lighting & campus crowd)
   - `event-hackathon.jpg` (Late-night software sprint teams)
   - `event-cultural-night.jpg` (Amphitheatre live concert & stage)
   - `event-ai-summit.jpg` (Keynote speaker & auditorium stage)
   - `landing-collage-workshop.jpg` (Collaborative design & engineering workshop)
7. **Core interactive flow to visualize ("Show the thing"):**
   Click **Claim Instant Pass** on `samVITya'26 · Day 01` -> spring button press + bell confirmation chime -> Apple Wallet-style **VITB Digital Event Pass (`VITB-2026-SM01-10428`)** expands in with live SVG QR path draw and `Main Amphitheatre · 6:30 PM` gate ready badge.
8. **Tone & format constraints:**
   - **Tone:** `cinematic` × `polished` (Apple Event × Linear product showcase — high contrast, generous negative space, crisp easing variety, NO SaaS feature checklists, NO waveform/equalizer clichés, NO invented endorsements).
   - **Format:** `1920×1080` landscape (`16:9`), `30 fps`, **`22.0s`** (`660 frames`).
   - **Voiceover:** Off (`--voice` not requested); audio driven by rhythmic electronic bed + tactile UI/impact SFX.
9. **Music & Cue Alignment:**
   - **Track:** `assets/music/happy-beats-business-moves-vol-11-by-ende-dot-app.mp3` (`114.84 BPM`, 87.6s).
   - **Strong cues (1.00):** `1.60s`, `3.70s`, `5.80s`, `6.34s`, `8.96s`, `9.50s`, `12.65s`, `17.91s`.

---

## 2. Pacing & Rhythm Architecture

**Declared Rhythm Pattern:** `SLAM-HOOK → ASYMMETRIC-STAGGER → TACTILE-INTERACTION → COMMAND-PAN → CLEAN-LOCK-OUTRO`

- **Beat Map & Transition Style:**
  - Scene handoffs overlap by **0.45s** across alternating clip tracks (`data-track-index="1"` and `"2"`) so both outgoing and incoming `.scene-stage` layers animate simultaneously (velocity-matched push, depth scale-zoom, and blur crossfade — ZERO dead-black jump cuts, ZERO premature exit fades).
  - Persistent untimed shared background canvas (`#bg-stage`) supplies `#080A12` midnight base, audio-reactive `#536DFF` / `#9068FF` radial spotlights, subtle architectural grid hairlines, and edge telemetry rails so there are always ≥ 3 depth layers visible.

---

## 3. 22-Second Storyboard (5 Scenes)

| Scene | Time Window | Duration | Track | Strong Cue Anchor | Visual Staging & Motion Choreography | Reading Time Hold | SFX Cues |
|---|---|---|---|---|---|---|---|
| **1. Hero Hook** | `0.00s – 3.95s` | `3.95s` | `1` | `1.60s` (`1.00`) | **BG:** Deep `#080A12` + `landing-hero-stage.jpg` slow Ken Burns push (`1.0 → 1.07`) framed behind dark editorial vignette & hairline rings. **MG:** Wordmark `VITB EVENTS` draws in top-left (`0.15s`), live pill `● THE CAMPUS IS ALIVE` pops (`0.35s`), stacked display words `YOUR CAMPUS.` / `YOUR MOMENT.` / `YOUR STAGE.` (`expo.out`) SLAM into lock on cue **`1.60s`** with tagline `One Campus. Every Event. One Platform.` sliding right below. | `1.60s → 3.50s` (**1.90s hold** on 7 short display words) | `1.60s` `impactSoft_medium_001.ogg` |
| **2. Asymmetric Event Showcase** | `3.50s – 9.25s` | `5.75s` | `2` | `3.70s`, `5.80s`, `6.34s` | **Transition in (`3.50s`):** Velocity-matched upward push + blur clear synced to **`3.70s`**. **Layout:** Split editorial canvas — left header `Something is always happening.` (`Plus Jakarta Sans` 76px) + sublabel `NOV 27 – DEC 12 · VIT BHOPAL`; right/center asymmetric staggered photo cards with 3D perspective tilt: (A) Tall feature card **samVITya'26** (`Dec 4–6 · Main Amphitheatre · Tejash Band & CIPHERX` — `event-cultural-night.jpg`), (B) **Health Hackathon 3.0** (`Nov 30 · VITB × Johns Hopkins` — `event-hackathon.jpg`), (C) **Tech Frenzy (Expo)** (`Today · 5:30 PM · AB2 Parking` — `event-ai-summit.jpg`). Subtle continuous parallax drift keeps cards alive. | `5.80s → 8.80s` (**3.00s clean hold** across all 3 cards) | `3.65s` `impactSoft_medium_004.ogg` (transition), `4.75s` / `5.28s` / `5.80s` `card-slide-1.ogg` / `rollover2.ogg` |
| **3. Student Flow → Digital Pass** | `8.80s – 14.45s` | `5.65s` | `1` | `8.96s`, `9.50s`, `12.65s` | **Transition in (`8.80s`):** Zoom-through reveal onto `8.96s`/`9.50s` downbeats. **Left panel (Apple-light UI surface `#FFFFFF`):** Mini Discover booking sheet for `samVITya'26 · Day 01` with `Main Amphitheatre · Dec 4 · 6:30 PM` + primary button `Reserve Campus Pass`. Driven pointer glides to button -> tactile `scale: 0.92 → 1.0` press ripple at **`10.54s`**. **Right panel:** Button press triggers an Apple Wallet-style **VITB Digital Pass (`#101426` dark anodized card)** sliding/expanding at `11.06s`, stamping `CONFIRMED · GATE OPEN` + drawing SVG QR matrix `VITB-2026-SM01-10428` cleanly onto strong cue **`12.65s`**. | Pass locked & readable `12.12s → 14.00s` (**1.88s crisp hold**) | `8.96s` `impactSoft_medium_002.ogg`, `10.54s` `interface/click_003.ogg`, `12.65s` `impact/impactBell_heavy_000.ogg` |
| **4. Club Stage & Multi-Venue Calendar** | `14.00s – 18.20s` | `4.20s` | `2` | `14.22s`, `16.34s` | **Transition in (`14.00s`):** Whip-pan slide (`14.00s → 14.40s`). **Layout:** Clean two-zone command view (`Got an event? Give it a stage.` + `Your weekend, figured out.`): left KPI counter climbs deterministically (`0 → 1,480` Verified RSVPs + `0 Clashes`); right crisp **Campus Calendar** multi-venue timeline rows (`Main Amphitheatre · Dec 4`, `Auditorium AB1 · Nov 27`, `AB2 Parking Area · Today 5:30 PM`) snapping into place cleanly on beat grid with live green `No Venue Conflict` status pills. | `15.40s → 17.75s` (**2.35s hold**) | `14.22s` `impactSoft_medium_003.ogg`, `15.28s` `interface/switch_007.ogg` |
| **5. Brand Payoff & Outro** | `17.75s – 22.00s` | `4.25s` | `1` | `17.91s` (`1.00`) | **Transition in (`17.75s`):** Focus-zoom pull-back synced to strong cue **`17.91s`**. **Layout:** Centered museum-grade dark lock-up over subtle orbiting ring glow & architectural frame marks — `VITB` monogram + `EVENTS` wordmark, hero callout `BE THERE WHEN IT HAPPENS.`, subhead `One Campus. Every Event. One Platform.`, clean pill CTA `Discover Campus Events ↗` (`#536DFF` glow rim), plus quiet metadata footer `VIT BHOPAL · STUDENT DISCOVERY · CLUB STAGE · ADMIN CALENDAR`. Holds crisp and bright through frame 660 (`22.00s`) — does NOT end on black. | `18.60s → 22.00s` (**3.40s final hold**) | `17.91s` `impactSoft_heavy_003.ogg` + `interface/bong_001.ogg` |
