<p align="center">
  <a href="https://github.com/Lee-study154/rea-motion-film/releases/tag/v1.0.0">
    <img src="./assets/cover/cover-1080p.png" width="100%" alt="REA — Let the interface tell the story. The original blue-and-white film cover, with a real Notion case-study page and layered interface details.">
  </a>
</p>

<p align="center">
  <a href="https://github.com/Lee-study154/rea-motion-film/releases/tag/v1.0.0">
    <img src="./assets/readme/film-preview.gif" width="100%" alt="A continuous, silent excerpt from the finished REA film: an input card becomes an investigation queue, a real case-study page opens in perspective, and the camera follows the clipboard call chain.">
  </a>
</p>

<p align="center">
  <a href="https://github.com/Lee-study154/rea-motion-film/releases/tag/v1.0.0"><b>Watch the full film (4K60 / 1080p60)</b></a>
  &nbsp;·&nbsp; <a href="./film/source/">The visual source</a>
  &nbsp;·&nbsp; <a href="https://github.com/morluto/rea">The product</a>
</p>

**REA Motion Film** is a 27-second product film about understanding how software works. Real REA case-study
screenshots sit alongside animated input cards, call chains and evidence panels, connected by camera moves
and continuous transitions. The finished film combines English narration and music, with a word-by-word close.

This is an independent creative project about [morluto/rea](https://github.com/morluto/rea), a CLI/MCP tool for
coding agents. The custom investigation panels explain public examples; they are not an official REA web app.

<p align="center">
  <img src="./assets/readme/film-frames.jpg" width="100%" alt="Four frames extracted from the approved 4K60 film: the input card, Notion's real case-study page, a clipboard data handoff and a real Hopper interface screenshot.">
</p>

## How it works

- **Objects carry the transitions.** The input card collapses into a work bar; the source link opens into a
  browser; a code excerpt moves into a call chain. Each new scene starts from something already on screen.
- **Real pages provide the evidence.** The Notion case-study page and Hopper screenshot come from the public
  REA project. Animated panels explain the examples without pretending to be captured product UI.
- **OneTake drives the motion.** HTML, CSS and JavaScript use OneTake's time-based curves, camera and transition
  helpers. The composition exposes `__seek(seconds)` so each frame can be reproduced at a specific time.
- **The final render is native 4K60.** The 27-second master has 1,620 frames, rendered from the timeline with
  motion-blur sampling. Narration and music are preserved from the approved mix; no separate SFX layer is added.

<details>
<summary>Original page and interface screenshots</summary>

The original page captures used in production are preserved in [`assets/screens/`](./assets/screens/).
These are source images, separate from the rendered frames above.

### Notion case study

<a href="./assets/screens/rea-notion-case-live.png"><img src="./assets/readme/notion-page.jpg" width="100%" alt="Original capture of REA's public Notion case study: How Notion copies text and HTML."></a>

### Native binary inspection

<a href="./assets/screens/rea-hopper-official.png"><img src="./assets/readme/hopper-screen.jpg" width="100%" alt="Real Hopper disassembly screenshot from the REA project, used for the film's independent native-binary example."></a>

Source provenance and SHA256 hashes: [screenshot manifest](./docs/screenshot-manifest.json).

</details>

## Use it

**The film.** Download the [4K60 master](https://github.com/Lee-study154/rea-motion-film/releases/download/v1.0.0/REA-film-4K60.mp4)
or the [1080p60 version](https://github.com/Lee-study154/rea-motion-film/releases/download/v1.0.0/REA-film-1080p60.mp4).
Both contain the full 27-second film and its soundtrack. The GIF above is an 8.5-second silent excerpt.

**The source.** Serve this repository locally with Python, then open the composition URL:

```bash
python3 -m http.server 8767 --bind 127.0.0.1
# Open http://127.0.0.1:8767/film/source/comp.html?play
# Inspect one moment: /film/source/comp.html?t=10.2
```

The source preview contains the visual timeline. The finished voice-and-music edit is delivered in the MP4s.
It needs no API key or installation of the REA product. See [production notes](./docs/production.md) for the
scene breakdown and the distinction between real captures and explanatory components.

```text
film/source/          editable HTML, CSS and JavaScript composition
assets/screens/       original public REA page and interface captures
assets/fonts/         Inter and IBM Plex Mono, with their licenses
assets/cover/         the original cover in 4K, 1080p and preview sizes
assets/readme/        animated excerpt, film frames and screenshot previews
vendor/onetake/       the actual motion library and its license
docs/                 production notes, source provenance and delivery checks
```

## Cover

The cover at the top is the original approved artwork: **“让界面开始讲故事” — “Let the interface tell the story.”**
Its typography, layout, colors and real case-study page have been preserved.
[Download the original 4K cover](https://github.com/Lee-study154/rea-motion-film/releases/download/v1.0.0/REA-cover-4K.png).

## License

Product: [morluto/rea](https://github.com/morluto/rea). Motion library:
[feitangyuan/onetake](https://github.com/feitangyuan/onetake), pinned to commit
`415758128aa45cc54340df40d8109363447f582e`, under its
[PolyForm Noncommercial license](./vendor/onetake/LICENSE). Fonts retain their SIL Open Font Licenses.

The soundtrack uses the supplied recording of **“Breathe” by Blu Cantrell featuring Sean Paul**, with English
narration. Music, screenshots, product names and other third-party material retain their respective rights;
this repository does not grant a new license to them. See [NOTICE](./NOTICE.md).
