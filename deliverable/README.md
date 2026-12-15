# TinyPal Kids · Bedtime partner paywall

Design assignment submission. Three files. Start with `index.html`; the appendix is optional reading:

1. **`index.html`: the case study.** Brief, research, competition (global and Indian), the parent's six questions, the annotated screen, pricing, metrics, introducing TinyPal Kids, and flow notes. The live prototype is embedded in it.
2. **`appendix.html`: supporting detail.** Competitor tables, India data, the child-safety spec, the introduction flow, smaller flow notes and all sources, linked from the case study.
3. **`prototype.html`: the interactive prototype.** Use the side panel to jump between states:
   1. Jiyu's team, before
   2. Bedtime partner paywall (the screen this assignment asks for)
   3. Added to cart
   4. Checkout (a simulated store sheet listing the plan and the $0 add-on trial)
   5. After checkout, trial started

   It also has a US / India price toggle.

## How to open

The embedded prototype and videos load most reliably from a local server:

```bash
cd deliverable
python3 -m http.server 8000
```

Then open http://localhost:8000/index.html. Opening `index.html` directly also works in most browsers.

## Reader analytics

The live site records how the case study is read: sections reached, active time, clicks, and taps inside the embedded prototype phones. It uses no cookies or third parties and stores no IP address. Data goes to a private Vercel Blob store and is shown at `/track`, which is locked by a password (and optionally Touch ID).

- Add `?me` to any page URL once to stop counting your own visits in that browser (`?notme` turns it back on).
- Add `?ref=name` to a link you send to see which link a visit came from.
- Setup on Vercel: connect a Blob store (gives `BLOB_READ_WRITE_TOKEN`), then set `STATS_PASSWORD` and `STATS_KEY` (any long random string) in the project's environment variables.
- The dashboard source is in `stats-app/`; `npm run build` there rebuilds `deliverable/track/` and `deliverable/track.js`.

## Notes

- The US prices are the brief's: Family Annual $79.99, bedtime partner $69.99/yr. India uses TinyPal's live ₹2,499 annual plan (App Store, checked 15 Dec 2026) plus my proposed ₹999/yr add-on.
- The morning note, the "How Tinu keeps Jiyu safe" safety policy (in Support), tap-to-talk interaction and the India add-on price are proposals, labelled as such on screen. The policy, consent flow, data retention, safeguarding staffing and store disclosures need TinyPal's legal, privacy and engineering sign-off before launch.
- Proposed microphone behaviour: off by default; Jiyu taps “Talk to Tinu” to start a debate turn and “Done” to stop. A visible Listening state and audible cue indicate capture. In bed, the story plays with the screen off and Jiyu picks what happens next out loud: a chime opens the mic for up to 8 seconds at each of 2–3 choice points, and a second chime closes it. No background listening; only the choice is used, not added to the morning note.
- Child-use telemetry is off at launch: no session counts, completion events, screen-off events, repeat-use counters, streaks or per-family progress. Only parent-account commercial events are measured. Any future child-use analytics require documented legal and platform review.
- Proposed data lifecycle: audio is streamed to a contracted speech provider only during a child-initiated debate turn and is not retained. A temporary transcript creates that night’s note, is deleted from primary systems within 24 hours after generation, and encrypted backups expire within 30 days. The note is deleted after 7 days. A safeguarding flag stores only a minimal excerpt and case context in a restricted system; the proposed case-file schedule is 12 months after closure, subject to legal approval and documented legal holds.
- The add-on trial is 7 calendar days from checkout (reminder on day 5, charge on day 8).
- Videos, the mascot and the design tokens come from the assignment attachments. Fonts are bundled in `assets/`. There is no Figma file: the prototype is built in HTML/CSS with TinyPal's design-system values.
