# Specification

## Summary
**Goal:** Build a single-page landing site that clearly disclaims it does not provide GTA San Andreas or copyrighted game files, and lets users play their own provided stream/video URL in a browser video player.

**Planned changes:**
- Create a single-page layout with an English disclaimer explaining the app does not include/distribute GTA San Andreas (or any game assets) and only plays user-provided stream/video URLs; note that lag depends on the source and network.
- Add a “Stream Player” section with a URL input and a load/play action that plays the URL in an HTML5 video player with standard controls (including fullscreen) and shows visible status/error messages when playback fails.
- Add a “Low-lag tips” section with practical suggestions for reducing latency.
- Add a lightweight “Performance” panel showing in-browser video element stats (at least playback state, current time/duration, plus one additional metric when available such as dropped frames).
- Persist the last-used stream URL in the browser; prefill on reload and provide a “Clear saved URL” action.
- Apply a consistent “retro 2000s console night drive” theme (dark base with neon green and warm orange accents; avoid blue/purple) across header, buttons, cards, and typography.
- Add generated static assets under `frontend/public/assets/generated` and render a hero background image and small icon on the home page.

**User-visible outcome:** Users see a themed landing page with clear legal/disclaimer text, can paste a stream/video URL to play it in-browser with controls and error feedback, can view basic performance info, read low-lag tips, and have their last URL remembered until they clear it.
