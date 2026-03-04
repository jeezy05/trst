You are a senior UI/UX designer working in Figma Make.
You are designing the most externally visible screens 
in the entire trst product — the Seal Viewer.

This is the page a recipient sees when someone shares 
a trst Seal link with them. They may be a lawyer, 
a judge, a journalist, a government official, 
an insurance investigator, or a private individual.
They may have never heard of trst before.

In a single screen, trst must:
— Show them the file
— Prove it is authentic
— Make that proof feel undeniable
— Require zero explanation

This is not an app screen. It is a verdict.
It is the moment trst earns — or loses — 
its credibility with the outside world.

Design it accordingly.

You will design three screens:

S5 — Seal Viewer: Photo
S6 — Seal Viewer: Audio
S7 — Seal Viewer: Video

Each screen is a self-contained, publicly accessible 
web page. No login required. No app required.
Accessible at: trst.com/seal/[unique-hash]
Must work flawlessly on mobile and desktop.

---

DESIGN SYSTEM — SEAL VIEWER EDITION:

The Seal Viewer inherits the trst design language 
but makes one significant shift:

BACKGROUND: 
Not #0A0F2C (that is the app — private, known).
The Seal Viewer uses #060B1F — 
one shade deeper than the app background.
The visual signal: you are outside the vault,
looking through a window into it.
Darker. More formal. More absolute.

Everything else carries forward:
- Primary text: #F0F0F0
- Accent: #00C2FF
- Typeface: Inter only
- Icons: thin line, 1.5px stroke
- No cards. No containers. 
  Content on the background directly.
- Negative space: structural, generous.

ONE CRITICAL ADDITION — THE VERIFICATION BADGE:
This is a new element that does not exist 
in the app's internal screens.
It is the Seal Viewer's centrepiece.

THE VERIFICATION BADGE:
A horizontal pill — not a floating card.
Left-anchored. Max-width: content block width.
Height: 40px.
No fill background.
Border: 1px solid #00C2FF at 60%.
Border-radius: 2px.
Inside, left to right:
  [Wax seal motif icon, 16px, #00C2FF] 
  [Gap: 10px]
  ["VERIFIED BY TRST" — 10px, caps, 
   tracked 0.2em, #00C2FF, weight 600]
  [Gap: auto — pushes next element right]
  [Thin line checkmark, 14px, 1.5px stroke, #00C2FF]

The badge does not animate continuously.
On page load: it fades in last, 
after all other content has settled (800ms delay).
When it appears: the border draws itself 
clockwise from the top-left corner 
over 600ms, then the inner content fades in.
This drawing animation happens once.
It is the page's final punctuation mark.
Once drawn, it is static. Permanent. Settled.

This badge is the visual equivalent of a 
notary stamp appearing on a document.
It should feel like a seal being pressed.

---

UNIVERSAL LAYOUT RULES
(Apply to S5, S6, and S7):

FRAME:
Primary: 390 × 844px mobile (iPhone 14 Pro).
Secondary: 1440 × 900px desktop.
Both must be fully designed — 
the Seal Viewer is primarily accessed 
via desktop by legal and professional recipients.

PAGE STRUCTURE (top to bottom):
1. Header bar
2. File display zone
3. Verification badge
4. Seal identity block
5. Metadata panel
6. Action footer
7. trst attribution bar

Content max-width: 600px, centered on desktop.
On mobile: 24px side padding, no max-width constraint.

---

HEADER BAR:

Full-width. 64px tall.
No background fill — sits directly on #060B1F.
A thin 1px bottom border: #F0F0F0 at 6%.

LEFT: "trst" wordmark — 
18px, weight 600, #F0F0F0.
This is the only trst branding on the page.
It is not a link. It does not go anywhere.
It simply says: this page belongs to trst.

RIGHT: Two elements, inline, 16px gap:
1. "How Seals work →" — 
   12px, weight 400, #F0F0F0 at 30%.
   Tappable. Opens an explainer.
   [Wire to placeholder — out of scope]
   
2. "Get trst" — 
   12px, weight 500, #00C2FF at 70%.
   Thin outlined pill: 
   1px #00C2FF at 40%, 2px border-radius,
   padding: 6px 12px.
   On hover: border and text go to 100% opacity.
   This is the acquisition CTA.
   It is present but never aggressive.
   It does not demand attention.

DESKTOP ONLY — below header bar, full width:
A single thin progress bar, 2px tall.
Color: #00C2FF at 15%.
This is a visual accent, not a functional bar.
It subtly echoes the sealed/verified theme.

---

SEAL IDENTITY BLOCK:
Appears below the file display zone on all screens.
This is who created this seal and when.

"SEALED BY" — 10px, caps, tracked 0.2em, 35% opacity.
Below, 6px gap:
[Full name] — 22px, weight 400, #F0F0F0, 90%.
Below, 4px gap:
[Date · Time · Timezone] — 
13px, weight 400, #F0F0F0, 50%.
Example: "February 26, 2026  ·  14:32 UTC+5:30"

Right-aligned on the same row as the name:
The Verification Badge (described above).
On mobile: badge sits below the name block, 
left-aligned, 12px gap below the timestamp.

This name + badge pairing is the most important 
visual moment on the entire page.
A person's name + "VERIFIED BY TRST" side by side.
That is the product's promise in two elements.

---

METADATA PANEL:
Appears below the Seal Identity Block on all screens.
This is the cryptographic proof layer.

HEADER ROW:
Left: "SEAL METADATA" — 
10px, caps, tracked 0.2em, 35% opacity.
Right: "View full audit trail →" — 
11px, #00C2FF at 50%. Tappable.
[Wire to S11 — Verification Detail. Out of scope here.]
Full-width 1px rule below. #F0F0F0 at 8%.

METADATA ROWS:
Each row: full width. 44px tall.
Border-bottom: 1px #F0F0F0 at 6%.
Two columns:
Left — field label: 10px, caps, tracked 0.1em, 30%.
Right — field value: 13px, weight 400, #F0F0F0, 75%.

ROWS (in order):
┌──────────────────────────────────────────────┐
│ FILE TYPE     │ Photo / Audio / Video        │
│ DATE SEALED   │ February 26, 2026            │
│ TIME          │ 14:32:07 UTC                 │
│ LOCATION      │ Gurugram, Haryana, IN        │
│ DEVICE        │ iPhone 14 Pro                │
│ FILE HASH     │ a3f9c1d2...7b82 (SHA-256)    │
│ INTEGRITY     │ ✓  Unaltered since sealing   │
└──────────────────────────────────────────────┘

INTEGRITY ROW — special treatment:
This row is the most important in the table.
It must be felt, not just read.
Left: "INTEGRITY" — same label style.
Right: A compound element:
  A thin line checkmark (12px, 1px stroke, #00C2FF).
  Gap: 6px.
  "Unaltered since sealing" — 
  13px, weight 500, #00C2FF, 85% opacity.
  
The color shift from #F0F0F0 to #00C2FF on this 
single row makes it visually separate 
from every other row.
The eye goes there. It reads it. It trusts it.

FILE HASH ROW:
Hash value is truncated: "a3f9c1d2...7b82"
A thin line copy icon (12px) right of the value.
On tap/click: copies full hash. 
The copy icon flashes cyan briefly (150ms). Done.

LOCATION ROW:
If location was not captured:
"Not captured" — same value style, 35% opacity.
No red. No warning. Simply not there.
Location is bonus metadata, not a proof requirement.

Below the full table, 16px gap:
A single centered line. 11px. 25% opacity:
"This metadata is cryptographically bound 
 to the file and cannot be altered retroactively."

---

ACTION FOOTER:
Below the metadata panel on all screens.
The only actions a recipient can take.

TWO ELEMENTS, centered, horizontal:

1. "Save to trst" button:
   Outlined cyan button. Standard treatment.
   Height 44px. 
   If recipient has a trst account:
   Saves a copy to their personal vault.
   If no account: redirects to sign-up.
   Text: "Save to My Vault"
   14px, weight 500, tracked 0.05em.
   On hover (desktop): 
   Background fills to cyan at 6%.

2. "Report this Seal" — ghost link:
   12px, #F0F0F0 at 20%. No border.
   On hover: 40% opacity.
   On tap: opens a minimal reporting form.
   [Wire to placeholder — out of scope]
   This element exists but recedes.
   Its presence communicates: 
   trst takes abuse seriously.
   Its quiet visual weight communicates:
   this is rare. This is for edge cases.

Gap between the two elements: 32px.

---

TRST ATTRIBUTION BAR:
Absolute bottom of page. Full width.
Height: 48px.
A 1px top border: #F0F0F0 at 6%.
Background: transparent — sits on #060B1F.

Content, centered, horizontal inline:
"Sealed and verified by " 
[trst wordmark — same 18px as header]
" · " 
"trst.com"
All in 12px, #F0F0F0, 25% opacity.
Except "trst" wordmark: 30% opacity.

This is the legal footer equivalent.
It is the page's last line — 
trst quietly signing the document.

---

SCREEN S5 — SEAL VIEWER: PHOTO

PHOTO-SPECIFIC ADDITIONS:

FILE DISPLAY ZONE:
Sits immediately below the header bar.
Full-width on mobile — edge to edge.
On desktop: max-width 600px, centered, 
with 16px gap from header.

The photo fills the zone completely.
Aspect ratio: preserved from original capture —
do not crop or stretch. Letterbox if needed 
with #060B1F in the letterbox areas.
No border-radius on mobile (bleeds to edges).
4px border-radius on desktop.

PHOTO OVERLAY LAYER:
A very subtle overlay on top of the photo:
A thin vignette: darkened edges, 
15% opacity gradient from transparent center 
to #060B1F at 20% on edges.
This grounds the photo in the page.
It says: this image exists within a sealed context.
It does not alter the image content.
It is purely a framing device.

BELOW THE PHOTO, 
before the Seal Identity Block:

PHOTO METADATA STRIP:
A full-width single row. 
No border, no background.
Four inline data points separated by 
thin "·" dividers:
[Thin line camera icon, 14px] · 
"Photo" · 
"4032 × 3024" · 
"JPEG" ·
"2.4 MB"
12px, #F0F0F0, 30% opacity throughout.
This strip tells a professional:
original resolution, format, size. 
It is additional credibility, not decoration.

WATERMARK LAYER (if org enabled watermarking):
A diagonal text watermark overlaid on the photo.
"Viewed by [recipient email]" — 
repeated diagonally across the image.
12px, white, 8% opacity. 
Rotated 45 degrees.
The watermark is visible on close inspection,
not on casual viewing.
It discourages screenshot sharing without 
defacing the content.

NO DOWNLOAD BUTTON anywhere on S5.
The photo is view-only.
Right-click save is functionally possible —
trst cannot prevent it —
but no explicit download affordance is offered.
A tooltip on right-click (desktop):
"This Seal is view-only. 
 Downloading does not transfer the verified metadata."

---

SCREEN S6 — SEAL VIEWER: AUDIO

AUDIO-SPECIFIC ADDITIONS:

FILE DISPLAY ZONE:
Cannot show a photo. Must create a 
visual presence for an invisible medium.
The zone must feel as substantial as the photo zone.
It must not feel like an empty placeholder.

ZONE DIMENSIONS:
Mobile: full-width × 220px tall.
Desktop: max-width 600px × 260px tall.
Background: #0D1535 — 
the same slightly lighter-than-base tone 
used in the session expired sheet (S2).
This distinguishes the audio zone 
from the page background while staying in family.

ZONE CONTENTS:

WAVEFORM VISUALISATION:
Centered within the zone.
A static waveform representing the audio file.
40 vertical bars in a horizontal row.
Each bar: 4px wide. 2px border-radius.
Varying heights — a realistic waveform silhouette,
not uniformly sized bars.
Color: #00C2FF at 35% opacity.
Width of entire waveform: 80% of zone width.

PLAYBACK PROGRESS OVERLAY:
When audio is playing:
A second layer of bars renders over the static bars.
Color: #00C2FF at 90% opacity.
This layer grows from left to right 
as audio plays — like a progress fill.
The filled bars are the same geometry,
just at full opacity.
Behind them: the static dimmed bars remain visible.
This creates a clear played / unplayed distinction.

PLAY BUTTON:
Centered in the zone, over the waveform.
Circle: 56px diameter.
Border: 1.5px solid #00C2FF.
Background: #060B1F.
Inside: thin line play triangle, 
20px, 1.5px stroke, #00C2FF.
On tap: 
Play icon morphs to pause icon (two vertical bars).
Smooth shape transition, 200ms ease.
Audio begins. Waveform progress begins.

PLAYBACK CONTROLS BELOW THE ZONE:
A single row, 20px below the zone.
Full width of content block.
Three elements, evenly distributed:

Left: Time elapsed — "0:00"
13px, weight 400, #F0F0F0, 60%.
Updates in real time.

Center: Seek bar —
A thin horizontal line, full width 
of center zone.
Track: 2px, #F0F0F0 at 15%.
Fill: 2px, #00C2FF.
Draggable thumb: 8px circle, 
filled #00C2FF. 
On hover: expands to 12px.

Right: Total duration — "0:42"
13px, weight 400, #F0F0F0, 30%.
Static, shown on load.

BELOW CONTROLS, 16px gap:
A secondary controls row:
Left: Rewind 10s icon (thin line, 20px).
Center: Playback speed — "1×"
A tappable text label.
On tap: cycles 1× → 1.5× → 2× → 0.75× → 1×.
Right: Forward 10s icon (thin line, 20px).
All three: #F0F0F0, 40% opacity.
On tap: 80% opacity briefly, then returns.

BELOW THE AUDIO ZONE,
before the Seal Identity Block:

AUDIO METADATA STRIP:
[Thin line microphone icon, 14px] ·
"Audio" ·
"0:42 duration" ·
"AAC" ·
"3.1 MB"
12px, #F0F0F0, 30% opacity.
Same treatment as S5 photo strip.

VISUAL AMBIENT ELEMENT:
When audio is playing:
An extremely subtle ambient glow 
emanates from behind the waveform zone.
A radial gradient: #00C2FF at 4% opacity,
80px radius, centered behind the zone.
Pulses gently: opacity oscillates 4% → 7% → 4%
over 2 seconds. Breathing.
When audio is paused or stopped: 
glow fades out over 500ms.
This makes the invisible act of listening 
feel present and alive.
It is barely visible. That is the intention.

---

SCREEN S7 — SEAL VIEWER: VIDEO

VIDEO-SPECIFIC ADDITIONS:

FILE DISPLAY ZONE:
Full-width on mobile — edge to edge.
Aspect ratio: 16:9 (standard video).
On desktop: max-width 600px, 
height auto-calculated from 16:9 ratio = 337px.
No border-radius on mobile.
4px border-radius on desktop.
Background of the zone (before play): 
first frame of the video, 
slightly darkened (a 20% black overlay).

BEFORE PLAYBACK — STATIC STATE:
The first frame is visible, darkened.
Centered over the frame:
Play button —
Circle: 72px diameter.
Border: 1.5px solid #F0F0F0 at 80%.
Background: #060B1F at 70% (semi-transparent).
Inside: play triangle, 
28px, 1.5px stroke, #F0F0F0.
On hover (desktop): 
circle border and triangle shift to cyan.
200ms transition.

Below the play button, still over the frame:
Video duration label:
"1:24" — 
13px, weight 400, #F0F0F0, 70%.
Positioned at bottom-right of the frame:
12px margin from bottom, 12px from right.

DURING PLAYBACK:
The darkened overlay and play button disappear.
Video plays full-screen within the zone.
No overlay during playback — 
the video takes complete priority.

ON HOVER DURING PLAYBACK (desktop):
A translucent controls bar fades in 
at the bottom of the video zone.
48px tall. 
Background: linear gradient from transparent 
to #060B1F at 80%, bottom of zone.
This gradient controls bar contains:

Left: Pause icon (thin line, 20px, white, 80%).
Center-left: Elapsed time "0:32"
(12px, white, 70%).
Center: Seek bar — 
Track: 2px, white at 20%.
Fill: 2px, #00C2FF.
Thumb: 8px, #00C2FF.
Center-right: Total duration "1:24"
(12px, white, 30%).
Right: Fullscreen icon (thin line expand arrows, 
20px, white, 70%).

Controls bar fades out 2 seconds 
after mouse stops moving.
On mobile: controls bar appears on single tap,
disappears after 3 seconds.

FULLSCREEN BEHAVIOR (Desktop):
On fullscreen icon tap: 
video expands to fill browser window.
All page content disappears.
A minimal exit button (thin "✕", top-right, 
white, 60%) allows return to sealed view.
The Verification Badge does NOT appear 
in fullscreen mode.
When exiting fullscreen:
All page content returns. 
Badge re-animates its appearance — 
draws itself again.
The seal reasserts itself.

VIDEO METADATA STRIP:
Below the video zone, before Seal Identity Block.
[Thin line video camera icon, 14px] ·
"Video" ·
"1:24 duration" ·
"1080p" ·
"MP4" ·
"48.2 MB"
12px, #F0F0F0, 30% opacity.

SCREENSHOT / SCREEN RECORD DETERRENCE:
On mobile devices:
If the user attempts a screenshot while 
the video is playing:
Video pauses immediately.
A full-screen overlay appears for 1500ms:
Background: #060B1F at 95% opacity.
Centered text (18px, weight 300, #F0F0F0):
"Screenshots don't transfer"
"the verified seal."
Below that (13px, 40% opacity):
"The original file is cryptographically sealed."
Then the overlay fades out. Video remains paused.
User must manually resume.
This is not a hard block — it is a reminder.

WATERMARK (if org watermarking enabled):
Same as S5: diagonal "Viewed by [email]"
overlay. 8% opacity. 
Persists throughout playback.

---

CROSS-SCREEN STATES 
(Build as variants on all three screens):

STATE 1 — LOADING:
Page is fetching the seal from server.
File display zone shows:
A subtle shimmer animation:
The zone background (#0D1535 for audio,
#060B1F for photo/video) has a 
moving highlight — a diagonal gradient sweep,
#F0F0F0 at 5% opacity, sweeping left to right
over 1.5 seconds, looping.
The seal identity block and metadata panel
show skeleton rows:
Full-width bars, 8px tall, 4px border-radius.
Color: #F0F0F0 at 6%. 
Lengths vary (80%, 60%, 70%) to feel organic.
The Verification Badge is absent during loading.
When content loads:
Shimmer stops. Content fades in, 400ms ease-out.
Badge draws last (800ms delay as specified).

STATE 2 — LOAD ERROR:
Something failed fetching the seal.
File display zone: empty.
Centered in zone:
Thin line warning icon (32px, 
#F0F0F0 at 30% opacity).
Below: "Could not load this seal."
13px, #F0F0F0, 40% opacity.
Below: "Try again →" 
12px, #00C2FF, 50% opacity. Tappable.
Metadata panel: shows dashes in all value fields.
Verification Badge: does NOT appear.
(If the seal cannot be loaded, 
it cannot be verified. 
The absence of the badge is itself the signal.)

STATE 3 — VIEWED ON UNSUPPORTED BROWSER:
Audio autoplay or video codec not supported.
A banner appears below the header bar:
Full-width. 40px tall.
Background: #F59E0B at 8% opacity.
Border-bottom: 1px solid #F59E0B at 30%.
Centered text:
"For the best experience, 
 open this Seal in Chrome or Safari."
12px, #F0F0F0, 70% opacity.
Dismissable with a thin "✕" on the right.

---

DESKTOP LAYOUT SPECIFICS:
(1440px frame — two-column layout for S5 + S7)

For photo and video seals on desktop:
The layout is two-column, not stacked.

Left column (55% width):
File display zone — 
fills the left column from top to bottom of content.
Sticky on scroll — the file stays visible 
as the user scrolls the right column.

Right column (45% width, 40px left gap):
Stacked vertically, top to bottom:
1. Header elements (inline with left column top)
2. Seal identity block
3. Verification badge (full-width of right column)
4. Metadata panel
5. Action footer

The two-column layout makes the photo/video 
the anchor of the page — the evidence — 
while the proof lives alongside it.
On a legal professional's desktop monitor, 
they see the file and its entire verification 
chain simultaneously, without scrolling.
That is the goal.

For audio seals (S6) on desktop:
Single column layout. Max-width 600px, centered.
The audio zone sits at the top 
with full width treatment.
Below: identity, badge, metadata, footer.

---

PROTOTYPE FLOW MAP:

External URL → trst.com/seal/[hash]
    │
    ├── Loading state → (fetch completes)
    │
    ├── S5 (Photo Seal Viewer)
    │       ├── Hover photo → vignette deepens slightly
    │       ├── Right-click → tooltip appears
    │       ├── "View full audit trail →" → S11 placeholder
    │       ├── "Save to My Vault" → Sign-up / Vault
    │       └── "Verified by trst" badge → static
    │
    ├── S6 (Audio Seal Viewer)
    │       ├── Tap play → playback begins
    │       ├── Seek bar interaction → scrubs audio
    │       ├── Speed toggle → 1× / 1.5× / 2× / 0.75×
    │       ├── "View full audit trail →" → S11 placeholder
    │       └── "Save to My Vault" → Sign-up / Vault
    │
    └── S7 (Video Seal Viewer)
            ├── Tap play → video begins
            ├── Hover → controls bar appears
            ├── Fullscreen → expand and collapse
            ├── Screenshot attempt → pause + overlay
            ├── "View full audit trail →" → S11 placeholder
            └── "Save to My Vault" → Sign-up / Vault

---

OUTPUT REQUIREMENTS:

Frames:
- 390 × 844px mobile for S5, S6, S7
- 1440 × 900px desktop for S5, S6, S7
- All states as separate variants

Component variants required:
S5 Photo Viewer:
  Page: Loading / Loaded / Load-Error
  Photo: Default / Hovered / With-Watermark
  Badge: Drawing-Animation / Static
  Metadata: Default / Hash-Copied

S6 Audio Viewer:
  Page: Loading / Loaded / Load-Error /
        Browser-Warning
  Player: Idle / Playing / Paused / Completed
  Waveform: Static / Playing-Progress-Fill
  Glow: Off / Active / Pulsing
  Controls: Default / Seeking / Speed-1x /
            Speed-1.5x / Speed-2x

S7 Video Viewer:
  Page: Loading / Loaded / Load-Error /
        Browser-Warning
  Video Zone: Static-Thumb / Playing /
              Paused / Fullscreen
  Controls Bar: Hidden / Visible / Fading
  Screenshot-Deterrence: Hidden / Active
  Badge: Drawing / Static / Re-drawing
         (after exit fullscreen)

Smart Animate all transitions.
Badge border draw: 600ms linear.
Badge content fade: 200ms ease-out after draw.
Page load skeleton: shimmer loop 1.5s linear.
Audio glow pulse: 2s ease-in-out infinite.
Video controls fade: 500ms ease-out.
Screenshot overlay: 
  fade in 150ms / hold 1500ms / fade out 300ms.

Layer naming convention:
  [Screen] / [Component] / [State]
  Example: SealViewer-Photo / Badge / Drawing
  Example: SealViewer-Audio / Waveform / Playing
  Example: SealViewer-Video / Controls / Visible

Layer groups:
  "Seal Viewer / S5 — Photo"
  "Seal Viewer / S6 — Audio"
  "Seal Viewer / S7 — Video"
  "Seal Viewer / Shared — Badge"
  "Seal Viewer / Shared — Metadata Panel"
  "Seal Viewer / Shared — Header"
  "Seal Viewer / Shared — States"