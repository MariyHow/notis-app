# Notis App Realignment Plan

## Overview

The current app (`notis-app - Copy`) was built as a B2B clinician burnout detection tool — SMS check-ins, Professional Fulfillment Scores, manager alert dashboards, and Oldenburg Burnout Inventory framing. Notis Health has since evolved into a B2C human performance and positive mental health company rooted in Dr. Corey Keyes' flourishing/languishing continuum (MHC-SF), whole-person care, and a personalized 90-day AI agent experience.

This plan realigns the app demo with the current brand, mission, product direction, and visual identity — without building new product functionality. The goal is a demo that accurately reflects what Notis Health is today so it can be used in conversations, pitches, and waitlist capture.

**Scope:** `index.html`, `styles.css`, `app.js`
**Non-goals:** Building actual AI agent logic, back-end integration, or new functional screens beyond what is described below.

---

## Sub-Tasks

---

### Sub-Task 1 — Messaging & Language Overhaul

**Status:** `[ ] pending`

**Intent**
Replace all clinician/burnout-centric language throughout the app with Notis Health's current vocabulary: flourishing, languishing, alignment, whole person, positive mental health, and the individual-first framing. Remove all references to the Oldenburg Burnout Inventory, Maslach survey, Stanford PFI, "the wall," "depletion signature," and hospital/workforce framing.

**Expected Outcomes**
- Every piece of copy in the app reflects the current Notis brand voice
- No clinical workforce language remains visible to a user
- The tagline, mission, and section labels match the website and LinkedIn

**Todo List**
1. Update `<title>` tag: `Notis — Perform from who you are.`
2. Update sidebar tagline from `"Noticing more so you lose less."` to `"Perform from who you are."`
3. Update Landing screen (`#landing`) eyebrow, headline, subtitle, stat blocks, and CTA cards to use flourishing/languishing language and the whole-person framing
4. Replace "Professional Fulfillment Score" (PFS) references throughout with "Alignment Score" and reframe the score reveal in `#checkin` to reflect the MHC-SF / Alignment Check framing
5. Replace the three check-in questions in `app.js` with the MHC-SF framing (Inner State / Connection / Alignment) — matching the Alignment Check already built for the website
6. Update the score reveal bubble copy: remove "early depletion signature," replace with flourishing/languishing language ("You may be languishing in one area — this is your starting point, not your ceiling.")
7. Update `#privacy` screen title and body copy to remove "48-hour head start before org signal" and reframe around individual ownership of data
8. Update `#brief` weekly brief copy to remove "AI admin agent / 3.2 hrs returned" and replace with whole-person insight language
9. Update `#manager` screen — see Sub-Task 4 for full replacement
10. Update the sidebar credit block: remove "Oldenburg Burnout Inventory validation / Emory University / Techstars" badge framing; replace with "Informed by Dr. Corey Keyes · MHC-SF · Techstars Emory Founder Catalyst"
11. Update `backed-strip` on landing to reflect current backing/validation context
12. Update insight copy in `app.js` (`insights[]` array) to reflect alignment/flourishing language rather than shift-based exhaustion patterns

**Relevant Context**
- [`index.html` lines 18–20](index.html) — brand + tagline
- [`index.html` lines 46–99](index.html) — landing screen copy
- [`index.html` lines 182–230](index.html) — check-in screen
- [`app.js` lines 46–50](app.js) — questions array
- [`app.js` lines 108–137](app.js) — `revealScore()` — score reveal copy
- [`app.js` lines 230–235](app.js) — insights array

---

### Sub-Task 2 — Visual Identity Update

**Status:** `[ ] pending`

**Intent**
Replace the plain text "Notis" wordmark in the sidebar with the actual Notis logo/symbol, and update visual color variables to match the warmer purple tone seen in the brand assets (the gradient icon uses a richer `#4A3ADB → #2D1B8A` range rather than the current `#5b2bb8 → #b06cff`). The bell+person symbol is central to the identity and should appear in the sidebar.

**Expected Outcomes**
- Sidebar shows the Notis bell+person symbol (SVG inline or img reference) alongside the wordmark
- The purple gradient variables are updated to match the brand's actual color palette
- The app feels visually consistent with the website and logo assets

**Todo List**
1. Add an inline SVG of the Notis bell+person symbol to the sidebar brand block in `index.html` (above or beside the wordmark text); use the purple gradient fill matching the logo
2. Update CSS root gradient variables:
   - `--accent` from `#7a3fd1` → `#4A3ADB`
   - `--accent-grad` from `linear-gradient(135deg, #5b2bb8 0%, #8a4ad9 50%, #b06cff 100%)` → `linear-gradient(135deg, #4A3ADB 0%, #5B4DE8 60%, #7B6CF0 100%)`
   - Adjust `--accent-2` and `--accent-soft` to match
3. Update `<title>` favicon reference if one exists (currently none — leave as-is)
4. Verify that all gradient text uses (`-webkit-background-clip: text`) still render correctly after the color update

**Relevant Context**
- [`styles.css` lines 1–17](styles.css) — CSS variables
- [`styles.css` lines 36–50](styles.css) — `.brand` and `.tagline` styles
- [`index.html` lines 17–20](index.html) — sidebar brand block
- Logo assets shared by user: bell+person symbol with rounded square, purple gradient background

---

### Sub-Task 3 — Navigation & Screen Structure Restructure

**Status:** `[ ] pending`

**Intent**
The current nav has two sections — "Employee Experience" and "Organization View" — which reflect the old B2B workforce product. The new structure should reflect the individual flourishing journey: an Overview, the Alignment Check experience, the personal results/insights view, and an "About Notis" screen. The manager/org dashboard should be removed or replaced.

**Expected Outcomes**
- Nav sections reflect the individual journey, not a B2B org hierarchy
- Screen labels and numbers match the new flow
- The sidebar no longer has "Employee Experience" / "Organization View" section headers

**Todo List**
1. Rename nav section headers:
   - "Employee Experience" → "Your Journey"
   - "Organization View" → remove entirely (or replace with "For Organizations" if the org pitch screen is kept as a separate sub-task)
2. Rename and renumber nav links to reflect the new flow:
   - `00 Overview` → keep, retitle landing
   - `01 SMS Inbox` → replace with `01 Alignment Check` (points to the check-in/assessment screen)
   - `02 Daily Check-In` → replace with `02 Your Results` (score reveal + insights)
   - `03 Privacy Panel` → replace with `03 Your Data` (simplified privacy, individual framing)
   - `04 Wearables` → keep or retitle `04 Connect Your Body` (wearables still relevant)
   - `05 Weekly Brief` → retitle `05 Your 90-Day Journey`
   - `06 Alert View` → replace with `06 For Organizations` (a simple org pitch slide, not a manager dashboard)
3. Update all `data-screen` attributes and `goTo()` calls to match any renamed screen IDs
4. Remove the SMS inbox screen (`#inbox`) from the nav — it no longer reflects the product; replace the landing CTA that points to it

**Relevant Context**
- [`index.html` lines 21–31](index.html) — nav links
- [`index.html` lines 70–74](index.html) — landing CTA row (points to inbox, wearables, manager)
- [`app.js` line 281](app.js) — `goTo('landing')` init call

---

### Sub-Task 4 — Landing Screen Rebuild

**Status:** `[ ] pending`

**Intent**
The landing screen is the first thing anyone sees. It currently leads with "Burnout · detected weeks before the wall" and positions Notis as a clinical detection tool. It needs to be rebuilt around the current mission: flourishing, whole-person performance, and the 90-day AI agent. The enroll bar should capture waitlist interest, not send an SMS check-in.

**Expected Outcomes**
- Landing eyebrow, headline, subtitle, and stat blocks reflect the current brand
- The three landing cards describe the Notis journey (Alignment Check → Insight → 90-day reset), not the SMS/wearables/score flow
- The enroll bar becomes a waitlist capture ("Join the waitlist") with email input instead of phone + "Send check-in"
- The stat blocks at the bottom are updated to meaningful current claims (remove "3.2 hrs returned by AI admin agent" and "Maslach 8 wks")

**Todo List**
1. Replace eyebrow: `"Burnout · detected weeks before the wall"` → `"Human Performance · Health Optimization"`
2. Replace headline: `"Noticing more so you lose less."` → `"Perform from who you are."`
3. Replace subtitle paragraph with the current mission statement from the website
4. Update enroll bar: change label to "Join the waitlist", change input from `type="tel"` to `type="email"`, change placeholder to `"your@email.com"`, change button to "Join waitlist →"; update `sendCheckIn()` in `app.js` to validate email format instead of phone digits
5. Update the three landing cards:
   - Card 1: "The Alignment Check" — 14 questions, 3 minutes, understand where you are
   - Card 2: "Your Pattern" — Inner State, Connection, Alignment; flourishing vs. languishing
   - Card 3: "The 90-Day Reset" — AI agent, whole-person, personalized actions
6. Update the four stat blocks:
   - Keep "8 wks" block but reframe: "Earlier signal than traditional assessments"
   - Replace "$142K replacement cost" with a flourishing/languishing stat (e.g., "1 in 3 adults are languishing — Dr. Corey Keyes")
   - Replace "3.2 hrs returned by AI admin agent" with a whole-person framing stat
   - Replace "48-hour head start" with something relevant (e.g., "90 days to build lasting behavioral change")
7. Update landing CTA buttons to point to the alignment check, results, and org screens

**Relevant Context**
- [`index.html` lines 44–100](index.html) — `#landing` section
- [`app.js` lines 17–43](app.js) — phone enroll logic to be replaced with email logic

---

### Sub-Task 5 — Check-In Screen: Alignment Check Reframe

**Status:** `[ ] pending`

**Intent**
The check-in screen currently simulates the old 3-question SMS burnout flow. It should now simulate the Alignment Check (MHC-SF 14-question flow) with the same three dimensions — Inner State, Connection, Alignment — and reveal an Alignment Score rather than a PFS. The phone UI can stay as it demonstrates how a mobile experience would feel, but the questions and score reveal must match the current product.

**Expected Outcomes**
- The screen eyebrow and title reflect "Alignment Check" not "Check-In + Score Reveal"
- The three questions become MHC-SF questions (or a representative sample) across the three dimensions
- The score reveal shows an Alignment Score with flourishing/languishing language
- The context panel on the right explains the MHC-SF / Keyes framework

**Todo List**
1. Update screen eyebrow from `"Screen 02 · Check-In + Score Reveal"` → `"Screen 01 · Alignment Check"`
2. Update headline and subtitle to describe the MHC-SF flow
3. Replace the 3 questions in `app.js` `questions[]` array with 3 representative MHC-SF questions (one per dimension: Inner State, Connection, Alignment) — keeping it as a 3-question demo for speed, but now framed correctly
4. Update the typing speed and score reveal timing to match — keep the 8-second deliberate pause as a signature beat, it still works
5. Replace `revealScore()` score bubble: change "Professional Fulfillment Score" label → "Your Alignment Score"; change tier copy from "Moderate fulfillment · early depletion signature" → "Realigning · some areas are working, some deserve attention"; update cohort line appropriately
6. Update the right-panel context metadata rows: replace Stanford PFI / Oldenburg with MHC-SF / Dr. Corey Keyes / Techstars Emory Founder Catalyst
7. Update `resetCheckin()` in `app.js` to reset with the new opening question

**Relevant Context**
- [`index.html` lines 181–230](index.html) — `#checkin` section
- [`app.js` lines 46–148](app.js) — questions, `sendReply()`, `revealScore()`, `resetCheckin()`

---

### Sub-Task 6 — Privacy Screen Reframe

**Status:** `[ ] pending`

**Intent**
The privacy screen currently frames data ownership around an "Employee-First Alert" and the distinction between what employees see vs. managers vs. HR. This is the old B2B org model. The new version should reframe privacy around the individual owning their own journey data — no manager column, no HR column.

**Expected Outcomes**
- Privacy screen reflects individual data ownership, not a 3-tier org hierarchy
- The "Employee-First Alert" toggle and 48-hour head start concept is removed
- Two columns at most: "Only You" and an optional "If you choose to share"

**Todo List**
1. Update screen title and subtitle
2. Replace the 3-column privacy grid with a 2-column layout: "Only You" and "If you choose to share" (coach, employer, etc.)
3. Remove the EFA (Employee-First Alert) toggle section entirely
4. Update the advisory block to reference MHC-SF and Keyes rather than Oldenburg
5. Update CTA buttons to reflect the new screen flow

**Relevant Context**
- [`index.html` lines 233–291](index.html) — `#privacy` section
- [`app.js` lines 153–159](app.js) — EFA toggle logic (can be removed)

---

### Sub-Task 7 — Weekly Brief → 90-Day Journey Screen

**Status:** `[ ] pending`

**Intent**
The weekly brief screen shows a 7-day chart of PFS scores and an AI-generated "clinical observation." It should be reframed as a preview of what the 90-day journey looks like — showing alignment score trends, flourishing progress, and whole-person insight language.

**Expected Outcomes**
- Screen title and copy reflect "Your 90-Day Journey" framing
- The chart still works but is labeled as Alignment Score, not PFS
- The insight cards reflect whole-person language (Inner State, Connection, Alignment)
- Stats reflect the new product: not "3.2 hrs returned / AI admin agent"

**Todo List**
1. Update eyebrow to `"Screen 04 · Your 90-Day Journey"`
2. Update headline and subtitle
3. Rename chart y-axis concept from PFS to Alignment Score
4. Update the three stat cards below the chart: replace "3.2 hrs · Time Returned · AI admin agent" with an alignment/flourishing stat; keep HRV wearable card if wearables are still included
5. Update the four insight strings in `app.js` `insights[]` array to reflect whole-person language (identity, values, alignment, inner state, connection) instead of shift-based exhaustion patterns
6. Update the 30-day projection text to use flourishing language
7. Update the cohort pulse banner to use flourishing/languishing framing

**Relevant Context**
- [`index.html` lines 441–509](index.html) — `#brief` section
- [`app.js` lines 230–254](app.js) — insights array and `typeInsight()`

---

### Sub-Task 8 — Manager Screen → For Organizations Screen (Option C: Both)

**Status:** `[ ] pending`

**Intent**
The current `#manager` screen is a B2B burnout alert dashboard. It will be rebuilt as a two-part "For Organizations" screen:

- **Top half:** Philosophy pitch — the "create conditions to flourish" framing, org offering (workshops, speaking, webinars), and the key reframe from the website ("How do we create the conditions for our people to flourish?" not "How do we get more out of our people?")
- **Bottom half:** Reimagined team flourishing data view — a team health summary using flourishing/languishing language, a live ticker reframed around flourishing ROI (not cost-of-inaction), and a simplified team table. The "Log for performance file" button is removed entirely.

**Expected Outcomes**
- Top section communicates the org philosophy and offering accurately
- Bottom section shows org-level data framed as "team flourishing health" not "burnout alerts"
- No references to Maslach, Oldenburg, "depletion signature," or "Log for performance file"
- The ticker and team table remain as demo assets but with fully relanguaged copy
- The alert card is replaced with a "Team Flourishing Signal" card using the same visual treatment

**Todo List**
1. Replace the `#manager` section HTML top with: eyebrow `"For Organizations"`, headline, subtitle from website org copy, three cards (Workshops / Speaking Engagements / Webinars & Experiences)
2. Add a divider with the philosophy quote: "How do we create the conditions for our people to flourish?"
3. Keep the spark chart and team table but replace all copy:
   - Alert tag: `"● Burnout signal · 8 wks ahead of Maslach"` → `"● Team Flourishing Signal"`
   - Alert head: reframe around team languishing/flourishing trend, remove Maslach reference
   - Alert sub: use flourishing language; remove "early-depletion signature"
4. Replace the two KPI cards:
   - "Cost of Inaction" ticker → "Flourishing ROI" — reframe ticker label and description around retention and human performance, not replacement cost per departing clinician
   - "Workforce That Stayed" card → keep concept, update copy to flourishing language
5. Remove the `btn-suppressed` "Log for performance file" button entirely; keep the `btn-supportive` "Schedule a supportive conversation" button
6. Update team table headers/copy to reflect flourishing scores rather than PFS/burnout alerts
7. Update `logAction()` in `app.js` — remove the `'file'` branch; keep `'supportive'` with updated confirmation copy
8. Update `startTicker()` description copy to match new framing
9. Update nav link label from `"Alert View"` → `"For Organizations"`

**Relevant Context**
- [`index.html` lines 511–594](index.html) — `#manager` section
- [`app.js` lines 257–278](app.js) — `startTicker()` and `logAction()`

---

### Sub-Task 9 — SMS Inbox: Keep + Add Alignment Check Screen (Option B: Two Screens)

**Status:** `[ ] pending`

**Intent**
The SMS inbox screen stays intact — the iMessage phone frame is a legitimate and compelling part of the 90-day reset story (how the check-in is delivered). However, the screen copy must be updated to remove clinician/hospital context and align with the broader Notis user.

A new screen (`#aligncheck`) is added to the nav as a separate screen — an interactive phone frame showing the Alignment Check (MHC-SF flow) inside a phone UI, consistent with the check-in screen interaction model already built in Sub-Task 5.

**Expected Outcomes**
- SMS inbox screen remains in the nav but copy is updated (no "shift-end," "scheduling texts," "Susan the manager," "ScheduleConnect" — these are hospital-specific details)
- The inbox context panel on the right is updated to describe the 90-day reset entry point, not a clinical workforce check-in
- A new `#aligncheck` screen is added to the nav showing the Alignment Check inside a phone frame, using the interactive flow built in Sub-Task 5
- The two screens together tell the story: "The SMS brings you in → the Alignment Check is where you begin"

**Todo List**
1. Update `#inbox` screen eyebrow, headline, subtitle to remove clinical workforce language
2. Update the phone inbox messages:
   - Change the Notis message preview from "Morning. 3 quick questions" to language matching the current Notis check-in ("Time for your daily check-in. 3 questions, 3 minutes.")
   - Replace "Susan (Manager)" contact with something neutral (e.g., a friend or family member)
   - Replace "ScheduleConnect" (hospital scheduling system) with something generic
   - Keep "Marcus" and "Tasha Brennan" — the personal human touch is intentional and resonant
3. Update the inbox context panel: update "Design choice" label and explanation to reflect the 90-day reset entry point framing; remove "Twilio short-code" and "post-shift" metadata
4. Add a new `#aligncheck` section to `index.html` — a screen with a phone frame containing the interactive Alignment Check (reuse the phone frame styles; the thread interaction from `#checkin` becomes the MHC-SF question flow)
5. Add `02 Alignment Check` nav link pointing to `#aligncheck`
6. Update landing CTA buttons: one pointing to `#inbox` ("See how you're reached"), one pointing to `#aligncheck` ("Take the Alignment Check")

**Relevant Context**
- [`index.html` lines 102–178](index.html) — `#inbox` section
- [`index.html` lines 23–24](index.html) — nav link
- [`styles.css` lines 164–284](styles.css) — phone frame and thread styles (reusable for new `#aligncheck` screen)
- Sub-Task 5 — the `#checkin` interactive phone frame is the template for the new `#aligncheck` screen

---

## Implementation Notes

- Sub-Tasks 1 and 2 (messaging + visual identity) should be done first as they establish the foundation every other screen builds on.
- Sub-Tasks 3 and 9 (nav restructure + inbox removal) should be done together since they are tightly coupled.
- Sub-Tasks 4–8 can then be done in screen order.
- The Notis bell+person SVG for Sub-Task 2 should be created as an inline SVG in the sidebar — no external image dependency.
- All `goTo()` navigation calls must be verified end-to-end after Sub-Tasks 3 and 9 to ensure no broken links.
