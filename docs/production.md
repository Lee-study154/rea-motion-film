# Production notes

The published film is the approved 27-second REA full-improved edit, rendered at 3840×2160 and 60fps.
It is a personal creative study about the public CLI/MCP product at https://github.com/morluto/rea.

## Scenes

| Time | Picture and motion |
| --- | --- |
| 0–3.8s | “Reverse / engineering / is / hard.” enters one word at a time, followed by the REA mark. |
| 3.8–6.2s | An input card turns and moves closer; capability selection, typing and send feedback lead into the queue. |
| 6.2–9.1s | Investigation rows advance individually; the camera follows the active work and the source link. |
| 9.1–11.2s | The source opens into a browser with the real Notion case-study page. A code excerpt moves into the next scene. |
| 11.2–13.7s | A call chain leads to TEXT/HTML payloads and a matching copy ID. |
| 13.7–16.4s | An explanatory calculator and evidence panel illustrate differing percentage behavior. |
| 16.4–18.7s | A real Hopper screenshot introduces a separate native-binary example. |
| 18.7–21s | Native evidence and explanation converge. |
| 21–27s | “TURN / QUESTIONS / INTO / EVIDENCE” cuts to the music, followed by the final brand frame. |

## What is real

The files in `assets/screens/` are saved captures of public REA project pages and an interface image from that
project. Their hashes match the recorded production evidence. The Notion and Hopper images are the raster
sources used in the film; the homepage and calculator captures provide additional original source context.
These images were saved during production in October 2026, not recaptured for this publication.

The input box, investigation queue, call nodes, calculator explanation and clipboard panels were designed for
the film. They describe examples; they are not a recording of a REA SaaS dashboard. The Hopper shot is a
separate `/usr/bin/true` / aarch64 example, not the decompiled calculator.

## Visual source

The visual composition is HTML/CSS/JavaScript driven by OneTake's `motion.js`. Its pure-time `__seek(t)` interface
allows deterministic frame sampling. The source copy keeps the original visual logic; only local asset paths
were adapted for this repository. A source manifest records the publication files.

The local preview plays only the picture. The full narration and music are preserved in the release MP4s;
there is no bundled standalone commercial music file. The preview GIF is cut from the completed master at
4.1–12.6 seconds, at 20fps. It does not replace the full movie.

## Delivery

- Original master: 3840×2160, 60fps, 27 seconds, 1,620 frames, H.264 + AAC.
- Download preview: 1920×1080, 60fps, downscaled from the master with the AAC stream copied intact.
- 4K SHA256: `b6bb91065749c3baae90c0cc1fda2821722536668aada609064e24cc7a347253`.
- The master was rendered from the timeline, not upscaled from the previous 1080p review video.
- Text and vector components render at 4K; saved raster screenshots retain their original level of detail.
- OneTake case studies informed the motion design. This is not the unpublished source of Daniel's film.

This publication packages the visual composition and finished films. It does not install the REA product or
claim to contain a complete one-command rerendering environment for the separately edited soundtrack.
