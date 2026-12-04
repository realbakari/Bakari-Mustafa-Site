# Page scenes

The animated scenes on `/the-message/mac/` (the hero and Sunday), `/gatherkit/` (the
check-in hero), `/kora/` (the import hero, the inspector and duplicates), `/takumi/`
(the Palette previewing themes), `/enishi/` (the quick log and Today on iPhone) and `/sera/`
(SERA Bar over a desktop, SERA using Mail, and stills of the cards, the Changes panel and a fleet), built with the
[Stageshow](LICENSE-stageshow) kit (MIT). `kit/` is the kit as it ships (version 1.1.1),
without its brand artwork. The scenes are in `src/`: `tm-*` for The Message, `gk-*` for
GatherKit, `ko-*` for Kora, `tk-*` for Takumi, `en-*` for Enishi, `se-*` for SERA. Kora's scenes import the kit file by file through
`src/ko-kit.ts`, so their stylesheet carries only the parts they use; their photos are
Unsplash crops in `assets/img/kora/scene/`. Their icons are the Hugeicons Kora draws
(free stroke-rounded set, [MIT](LICENSE-hugeicons)), in `src/ko-icons.ts`, which
`node scripts/hugeicons.mjs <unpacked @hugeicons/core-free-icons package>` writes from the
list at the top of that script. Takumi's scene uses the themes' own skies and previews,
copied to `assets/img/takumi/`. Enishi's scenes import the kit file by file through
`src/en-kit.ts`, follow the page's light or dark theme, and use the app's stock sample faces,
cropped small in `assets/img/enishi/scene/`; their icons are lucide, standing in for SF Symbols.
SERA's scenes import the kit through `src/se-kit.ts` and follow the page's theme too. The halo is
SERA's own mark, drawn from the app's geometry; the app and file icons in `assets/img/sera/scene/`
are macOS's own, exported small; the other icons are lucide. SERA's build writes the kit's styles
to `assets/js/sera/kit/stageshow.css` and the scenes' own to `stages.css`, and the page loads both.

```bash
npm install
npm run build
```

The build writes `assets/js/the-message/stages.js`, `assets/js/gatherkit/stages.js`,
`assets/js/kora/stages.js`, `assets/js/takumi/stages.js`, `assets/js/enishi/stages.js` and
`assets/js/sera/stages.js`, each with its
`stages.css`, which the pages load. `npm run build:the-message`, `npm run build:gatherkit`,
`npm run build:kora`, `npm run build:takumi`, `npm run build:enishi` and `npm run build:sera` build one
page's scenes.
Jekyll skips this folder because its name starts with an underscore.
The Stageshow skill itself (references, examples and the `film.mjs` used to rehearse the scenes) is
installed at `.agents/skills/stageshow/`.
