# Mockup notes (Round 1)

- Static export (`output: "export"`): no API routes, server actions, database or network calls.
- The diagnosis is scripted: the chosen sample photo maps to a pre-written result after a
  2-second animation (`src/app/app/diagnosis/page.tsx`).
- Sample data lives in `src/data/`. Each file starts with a "SAMPLE DATA" comment.
- Guided demo steps: `src/components/tour/steps.ts` (same order as the video script).
- To record the video: open `/`, click **Start guided demo**, and press **Next** through all
  12 steps. Use the browser at 1440×900, or a real phone for the farmer screens.

## Before submitting

- [x] Real, openly licensed disease and field photos added and credited (README, site footer, on-photo labels)
- [ ] Optional: swap in the team's own field photos and keep the credits table up to date
- [ ] Record `public/audio/treatment-bn.mp3`
- [ ] Fill in the deck, video and live-mockup links in the README
- [ ] Repo public, created on or after Nov 25, 2026
