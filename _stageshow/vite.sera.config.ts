import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The SERA page's scenes: one script and two stylesheets in the site's assets,
// loaded by sera.md. `npm run build` builds every page's scenes.
//
// The kit keeps all its CSS in `@layer stageshow`. This build writes those
// layers to kit/stageshow.css and leaves the scenes' own rules in stages.css,
// so the kit's styles and SERA's stay apart on the page, as they are in the
// source (and Stageshow's film.mjs can tell them apart when it rehearses).
const out = resolve(__dirname, '../assets/js/sera')

function splitKitCss(): Plugin {
  return {
    name: 'sera-split-kit-css',
    apply: 'build',
    closeBundle() {
      const file = resolve(out, 'stages.css')
      const css = readFileSync(file, 'utf8')
      let kit = ''
      let own = ''
      let at = 0
      for (;;) {
        const start = css.indexOf('@layer stageshow{', at)
        if (start < 0) break
        let depth = 0
        let end = start
        for (let i = start; i < css.length; i++) {
          if (css[i] === '{') depth++
          else if (css[i] === '}' && --depth === 0) { end = i + 1; break }
        }
        own += css.slice(at, start)
        kit += css.slice(start, end)
        at = end
      }
      own += css.slice(at)
      if (!kit) return
      mkdirSync(resolve(out, 'kit'), { recursive: true })
      writeFileSync(resolve(out, 'kit/stageshow.css'), kit)
      writeFileSync(file, own)
    },
  }
}

export default defineConfig({
  plugins: [react(), splitKitCss()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: '../assets/js/sera',
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: { entry: 'src/sera.tsx', formats: ['iife'], name: 'SeraStages', fileName: () => 'stages.js', cssFileName: 'stages' },
  },
})
