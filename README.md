<div align="center">
  <a href="https://marea-animations.plovatto.dev/">
    <img alt="Marea: motion that feels like silk. Animated WebGL backgrounds with zero dependencies, typed, for vanilla, web components and React, over a background that morphs through the glow, aurora, orchid, midnight and lava presets" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/hero-en.webp" width="100%">
  </a>

  <br>
  <br>

<a href="https://marea-animations.plovatto.dev/"><img alt="Live demo" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-live-en.webp" height="48"></a>
&nbsp;
<a href="https://www.npmjs.com/package/@plovatto/marea-animations"><img alt="npm" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-npm.webp" height="48"></a>
&nbsp;
<a href="https://github.com/Plovatto/marea-animations/blob/main/README.pt-BR.md"><img alt="Versão em português" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-lang-en.webp" height="48"></a>

  <br>
  <br>

<a href="https://github.com/Plovatto/marea-animations/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/marea-animations/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://www.npmjs.com/package/@plovatto/marea-animations"><img alt="npm" src="https://img.shields.io/npm/v/@plovatto/marea-animations?style=flat-square&color=1a9ca6"></a>
<a href="https://bundlephobia.com/package/@plovatto/marea-animations"><img alt="Minzipped size" src="https://img.shields.io/bundlephobia/minzip/@plovatto/marea-animations?style=flat-square&label=size"></a>
<img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square">
<img alt="TypeScript" src="https://img.shields.io/badge/types-included-3178c6?style=flat-square">
<a href="https://github.com/Plovatto/marea-animations/blob/main/LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Animated WebGL backgrounds: 3D silk, mesh gradient, aurora, liquid metal, flowing lines, lava blobs, layered waves, terrain dunes, flow fields and ribbons. Zero dependencies, typed, with a vanilla API, a web component and a React component.</p>

<p align="center"><img alt="" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/brand-stripe.svg" width="100%" height="8"></p>

<details>
<summary><strong>Table of contents</strong></summary>

- [Ten styles](#ten-styles)
- [Presets](#presets)
- [Install](#install)
- [Usage](#usage)
- [Options](#options)
- [Methods](#methods)
- [How it works](#how-it-works)
- [Try it on your phone](#try-it-on-your-phone)
- [Development](#development)
- [Contributing](#contributing)
- [Security](#security)
- [Changelog](#changelog)
- [Author](#author)
- [License](#license)

</details>

## Ten styles

Switch the look with one option. Every style takes the same colors, speed, pointer and quality settings.

<img alt="The ten styles: silk, mesh, aurora, liquid, lines, blobs, waves, dunes, flow and ribbons, each shown with the preset that uses it" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/styles-en.webp" width="100%">

## Presets

<img alt="The 19 presets in a grid, from silk and ocean to lagoon and glow, plus your own colors and color harmonies" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/presets-en.webp" width="100%">

## Install

```bash
npm install @plovatto/marea-animations
```

## Usage

<img alt="Three ways in: the Marea class in plain JavaScript, the marea-gradient custom element and the MareaGradient React component" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/usage-en.webp" width="100%">

```html
<canvas id="bg" style="position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1"></canvas>

<script type="module">
  import { Marea } from '@plovatto/marea-animations'

  const bg = new Marea('#bg', { preset: 'silk' })

  bg.set({ colors: ['#0a3d91', '#4dd0e1', '#d6fbff'] })
  bg.preset('aurora', { duration: 2000 })
</script>
```

Call `bg.destroy()` when the element leaves the page. Color changes are interpolated in OKLab, and changing `speed` never makes the animation jump.

### Web component

```html
<script type="module">
  import '@plovatto/marea-animations/element'
</script>

<marea-gradient preset="nightfall" style="height: 100vh"></marea-gradient>
```

Every option is also an attribute in kebab-case (`pointer-strength="0.8"`). The style name is the `effect` attribute, and the instance is available as `element.marea`.

### React

```jsx
import { MareaGradient } from '@plovatto/marea-animations/react'

export function Hero() {
  return <MareaGradient preset="ocean" effect="silk" style={{ height: '100vh' }} />
}
```

The component accepts every option as a prop, takes the style name as `effect` (`style` is the CSS prop), applies prop changes with a transition and exposes the `Marea` instance through `ref`. It needs React 19.

## Options

| Option                                                 | Default              | Description                                                                               |
| ------------------------------------------------------ | -------------------- | ----------------------------------------------------------------------------------------- |
| `preset`                                               | none                 | One of the presets below                                                                  |
| `style`                                                | `'silk'`             | `silk`, `mesh`, `aurora`, `liquid`, `lines`, `blobs`, `waves`, `dunes`, `flow`, `ribbons` |
| `colors`                                               | 5 colors             | 1 to 6 hex colors, or one hex color to build a palette from                               |
| `harmony`                                              | none                 | Palette built from a single color: `analogous`, `complementary`, `triadic`, `monochrome`  |
| `background`                                           | `'#14061f'`          | Background color (fog, vignette, intro fade)                                              |
| `speed`                                                | `1`                  | Overall speed                                                                             |
| `flowSpeed`, `waveSpeed`, `colorSpeed`                 | `1`, `1`, `0`        | Speed of the shape, the waves and the color cycling                                       |
| `drift`, `direction`                                   | `0`, `0`             | Constant drift and its angle in degrees                                                   |
| `scale`                                                | `1`                  | Pattern size                                                                              |
| `amplitude`                                            | `1`                  | Depth of the folds                                                                        |
| `warp`                                                 | `1`                  | Field distortion                                                                          |
| `sheen`, `lightAngle`                                  | `0.6`, `125`         | Highlight strength and light direction in degrees                                         |
| `tilt`                                                 | `0.3`                | 3D perspective (0 to 0.75)                                                                |
| `grain`, `vignette`                                    | `0.22`               | Film grain and vignette                                                                   |
| `saturation`, `brightness`                             | `1`                  | Final adjustments                                                                         |
| `pointer`                                              | `'lens'`             | Pointer effect: `lens`, `swirl`, `ripple`, `none`                                         |
| `pointerStrength`, `pointerRadius`, `pointerSmoothing` | `0.6`, `0.35`, `0.5` | Pointer effect tuning                                                                     |
| `ripples`                                              | `0.6`                | Strength of `splash()` ripples                                                            |
| `parallax`, `scrollSpeed`                              | `0`                  | Scroll parallax and scroll-driven motion                                                  |
| `seed`                                                 | `0`                  | Changes the composition                                                                   |
| `quality`                                              | `'auto'`             | `auto` lowers the internal resolution to hold the frame rate; `low`, `medium`, `high`     |
| `fps`                                                  | `0`                  | Frame rate cap (0 means the display rate)                                                 |
| `resolution`, `maxPixelRatio`                          | `1`, `1.5`           | Device pixel ratio multiplier and cap                                                     |
| `transition`, `easing`                                 | `1200`, `'smooth'`   | Default duration (ms) and easing of `set()`                                               |
| `reducedMotion`                                        | `'respect'`          | Slows the animation down for people who ask for reduced motion                            |
| `autoplay`                                             | `true`               | Starts playing as soon as it is created                                                   |

Presets: `silk`, `ocean`, `aurora`, `dusk`, `pearl`, `pastel`, `neon`, `mint`, `lava`, `chrome`, `midnight`, `orchid`, `tide`, `nightfall`, `amber`, `dawn`, `breeze`, `lagoon`, `glow`.

## Methods

`set(options, { duration, easing })` · `preset(name, transition?)` · `cycle(items, { interval })` · `pulse(strength?)` · `splash(x?, y?, strength?)` · `play()` · `pause()` · `snapshot(type?)` → `Promise<Blob | null>` · `toJSON()` · `resize()` · `destroy()`

The package also exports `presets`, `defaults`, `easings`, `paletteFrom`, `hexToOklab` and `oklabToHex`.

## How it works

- Most styles draw everything in a fragment shader over a single triangle, so there are no facets.
- `dunes` is a real displaced mesh: Perlin relief, simplex color layers and animated grain, framed from the canvas size in CSS pixels so it looks the same at any pixel ratio.
- The animation pauses off screen and in hidden tabs, recovers from a lost WebGL context and dithers the output against banding.

<img alt="Built for the background: zero dependencies, OKLab transitions, adaptive quality, pauses off screen, pointer and scroll effects, and reduced motion" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/features-en.webp" width="100%">

## Try it on your phone

<a href="https://marea-animations.plovatto.dev/"><img alt="A QR code for marea-animations.plovatto.dev, next to the live demo address and the npm package name" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/demo-en.webp" width="100%"></a>

## Development

<details>
<summary>Run the demo and the checks</summary>

Requires [Node.js](https://nodejs.org/) 24 (see [`.nvmrc`](.nvmrc)) and npm.

```bash
git clone https://github.com/Plovatto/marea-animations.git
cd marea-animations
npm install
npm run dev
```

Then open `http://localhost:5173/demo/`.

| Command                | Description                                         |
| :--------------------- | :-------------------------------------------------- |
| `npm run dev`          | Starts the demo with hot reload                     |
| `npm run build`        | Builds the library and its type declarations        |
| `npm run build:demo`   | Builds the demo site                                |
| `npm run lint`         | Runs ESLint                                         |
| `npm run typecheck`    | Runs the type check                                 |
| `npm test`             | Runs the tests                                      |
| `npm run format:check` | Checks formatting with Prettier                     |
| `npm run check:dead`   | Finds unused files and exports with knip            |
| `npm run check:dupes`  | Finds duplicated code with jscpd                    |
| `npm run check:arch`   | Checks the dependency rules with dependency-cruiser |

Every pull request runs these checks in the [CI workflow](.github/workflows/ci.yml). Publishing a GitHub release runs them again and publishes the package to npm with provenance.

</details>

## Contributing

Read the [contribution guide](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).

## Security

Report vulnerabilities as described in the [security policy](SECURITY.md).

## Changelog

Changes are listed in the [changelog](CHANGELOG.md).

## Author

Built by [@Plovatto](https://github.com/Plovatto).

## License

Distributed under the [MIT License](LICENSE).
