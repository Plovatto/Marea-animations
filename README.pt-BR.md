<div align="center">
  <a href="https://marea-animations.plovatto.dev/">
    <img alt="Marea: movimento com toque de seda. Fundos animados em WebGL sem dependências, tipados, para JS puro, web components e React, sobre um fundo que passa pelos presets glow, aurora, orchid, midnight e lava" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/hero-pt.webp" width="100%">
  </a>

  <br>
  <br>

<a href="https://marea-animations.plovatto.dev/"><img alt="Ver a demo" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-live-pt.webp" height="48"></a>
&nbsp;
<a href="https://www.npmjs.com/package/@plovatto/marea-animations"><img alt="npm" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-npm.webp" height="48"></a>
&nbsp;
<a href="https://github.com/Plovatto/marea-animations/blob/main/README.md"><img alt="English version" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/btn-lang-pt.webp" height="48"></a>

  <br>
  <br>

<a href="https://github.com/Plovatto/marea-animations/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/Plovatto/marea-animations/ci.yml?branch=main&style=flat-square&label=CI"></a>
<a href="https://www.npmjs.com/package/@plovatto/marea-animations"><img alt="npm" src="https://img.shields.io/npm/v/@plovatto/marea-animations?style=flat-square&color=1a9ca6"></a>
<a href="https://bundlephobia.com/package/@plovatto/marea-animations"><img alt="Tamanho minificado e comprimido" src="https://img.shields.io/bundlephobia/minzip/@plovatto/marea-animations?style=flat-square&label=size"></a>
<img alt="Sem dependências" src="https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square">
<img alt="TypeScript" src="https://img.shields.io/badge/types-included-3178c6?style=flat-square">
<a href="https://github.com/Plovatto/marea-animations/blob/main/LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/license-MIT-brightgreen?style=flat-square"></a>
</div>

<br>

<p align="center">Fundos animados em WebGL: seda 3D, gradiente mesh, aurora, metal líquido, linhas, bolhas de lava, ondas em camadas, dunas, campos de fluxo e fitas. Sem dependências, tipado, com API em JS puro, um web component e um componente React.</p>

<p align="center"><img alt="" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/brand-stripe.svg" width="100%" height="8"></p>

<details>
<summary><strong>Sumário</strong></summary>

- [Dez estilos](#dez-estilos)
- [Presets](#presets)
- [Instalação](#instalação)
- [Uso](#uso)
- [Opções](#opções)
- [Métodos](#métodos)
- [Como funciona](#como-funciona)
- [Teste no celular](#teste-no-celular)
- [Desenvolvimento](#desenvolvimento)
- [Contribuição](#contribuição)
- [Segurança](#segurança)
- [Histórico de versões](#histórico-de-versões)
- [Autoria](#autoria)
- [Licença](#licença)

</details>

## Dez estilos

Troque o visual com uma opção. Todos os estilos aceitam as mesmas cores, velocidade, ponteiro e qualidade.

<img alt="Os dez estilos: silk, mesh, aurora, liquid, lines, blobs, waves, dunes, flow e ribbons, cada um com o preset que o usa" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/styles-pt.webp" width="100%">

## Presets

<img alt="Os 19 presets em uma grade, de silk e ocean a lagoon e glow, além de cores próprias e harmonias de cores" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/presets-pt.webp" width="100%">

## Instalação

```bash
npm install @plovatto/marea-animations
```

## Uso

<img alt="Três jeitos de usar: a classe Marea em JavaScript puro, o elemento customizado marea-gradient e o componente React MareaGradient" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/usage-pt.webp" width="100%">

```html
<canvas id="bg" style="position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1"></canvas>

<script type="module">
  import { Marea } from '@plovatto/marea-animations'

  const bg = new Marea('#bg', { preset: 'silk' })

  bg.set({ colors: ['#0a3d91', '#4dd0e1', '#d6fbff'] })
  bg.preset('aurora', { duration: 2000 })
</script>
```

Chame `bg.destroy()` quando o elemento sair da página. As mudanças de cor são interpoladas em OKLab, e mudar `speed` nunca faz a animação dar um salto.

### Web component

```html
<script type="module">
  import '@plovatto/marea-animations/element'
</script>

<marea-gradient preset="nightfall" style="height: 100vh"></marea-gradient>
```

Toda opção também é um atributo em kebab-case (`pointer-strength="0.8"`). O nome do estilo é o atributo `effect`, e a instância fica disponível em `element.marea`.

### React

```jsx
import { MareaGradient } from '@plovatto/marea-animations/react'

export function Hero() {
  return <MareaGradient preset="ocean" effect="silk" style={{ height: '100vh' }} />
}
```

O componente aceita toda opção como prop, recebe o nome do estilo em `effect` (`style` é a prop de CSS), aplica as mudanças de prop com transição e expõe a instância `Marea` por `ref`. Exige React 19.

## Opções

| Opção                                                  | Padrão               | Descrição                                                                                 |
| ------------------------------------------------------ | -------------------- | ----------------------------------------------------------------------------------------- |
| `preset`                                               | nenhum               | Um dos presets abaixo                                                                     |
| `style`                                                | `'silk'`             | `silk`, `mesh`, `aurora`, `liquid`, `lines`, `blobs`, `waves`, `dunes`, `flow`, `ribbons` |
| `colors`                                               | 5 cores              | 1 a 6 cores hex, ou uma cor hex para gerar uma paleta                                     |
| `harmony`                                              | nenhum               | Paleta gerada a partir de uma cor: `analogous`, `complementary`, `triadic`, `monochrome`  |
| `background`                                           | `'#14061f'`          | Cor de fundo (névoa, vinheta, fade de entrada)                                            |
| `speed`                                                | `1`                  | Velocidade geral                                                                          |
| `flowSpeed`, `waveSpeed`, `colorSpeed`                 | `1`, `1`, `0`        | Velocidade da forma, das ondas e do ciclo de cores                                        |
| `drift`, `direction`                                   | `0`, `0`             | Deriva constante e seu ângulo em graus                                                    |
| `scale`                                                | `1`                  | Tamanho do padrão                                                                         |
| `amplitude`                                            | `1`                  | Profundidade das dobras                                                                   |
| `warp`                                                 | `1`                  | Distorção do campo                                                                        |
| `sheen`, `lightAngle`                                  | `0.6`, `125`         | Intensidade do brilho e direção da luz em graus                                           |
| `tilt`                                                 | `0.3`                | Perspectiva 3D (0 a 0.75)                                                                 |
| `grain`, `vignette`                                    | `0.22`               | Granulado de filme e vinheta                                                              |
| `saturation`, `brightness`                             | `1`                  | Ajustes finais                                                                            |
| `pointer`                                              | `'lens'`             | Efeito do cursor: `lens`, `swirl`, `ripple`, `none`                                       |
| `pointerStrength`, `pointerRadius`, `pointerSmoothing` | `0.6`, `0.35`, `0.5` | Ajuste do efeito do cursor                                                                |
| `ripples`                                              | `0.6`                | Força das ondas de `splash()`                                                             |
| `parallax`, `scrollSpeed`                              | `0`                  | Parallax de rolagem e movimento guiado pela rolagem                                       |
| `seed`                                                 | `0`                  | Muda a composição                                                                         |
| `quality`                                              | `'auto'`             | `auto` reduz a resolução interna para manter a taxa de quadros; `low`, `medium`, `high`   |
| `fps`                                                  | `0`                  | Limite de quadros por segundo (0 usa a taxa da tela)                                      |
| `resolution`, `maxPixelRatio`                          | `1`, `1.5`           | Multiplicador da densidade de pixels e seu limite                                         |
| `transition`, `easing`                                 | `1200`, `'smooth'`   | Duração padrão (ms) e curva de `set()`                                                    |
| `reducedMotion`                                        | `'respect'`          | Desacelera a animação para quem pede movimento reduzido                                   |
| `autoplay`                                             | `true`               | Começa a tocar assim que é criado                                                         |

Presets: `silk`, `ocean`, `aurora`, `dusk`, `pearl`, `pastel`, `neon`, `mint`, `lava`, `chrome`, `midnight`, `orchid`, `tide`, `nightfall`, `amber`, `dawn`, `breeze`, `lagoon`, `glow`.

## Métodos

`set(options, { duration, easing })` · `preset(name, transition?)` · `cycle(items, { interval })` · `pulse(strength?)` · `splash(x?, y?, strength?)` · `play()` · `pause()` · `snapshot(type?)` → `Promise<Blob | null>` · `toJSON()` · `resize()` · `destroy()`

O pacote também exporta `presets`, `defaults`, `easings`, `paletteFrom`, `hexToOklab` e `oklabToHex`.

## Como funciona

- A maioria dos estilos desenha tudo em um fragment shader sobre um único triângulo, então não há facetas.
- `dunes` é uma malha deslocada de verdade: relevo Perlin, camadas de cor simplex e granulado animado, enquadrada pelo tamanho do canvas em pixels CSS para ficar igual em qualquer densidade de pixels.
- A animação pausa fora da tela e em abas ocultas, se recupera de um contexto WebGL perdido e aplica dithering na saída contra bandas de cor.

<img alt="Feito para o fundo: sem dependências, transições em OKLab, qualidade adaptativa, pausa fora da tela, efeitos de ponteiro e rolagem, e movimento reduzido" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/features-pt.webp" width="100%">

## Teste no celular

<a href="https://marea-animations.plovatto.dev/"><img alt="Um QR code para marea-animations.plovatto.dev, ao lado do endereço da demo e do nome do pacote no npm" src="https://raw.githubusercontent.com/Plovatto/marea-animations/main/.github/assets/demo-pt.webp" width="100%"></a>

## Desenvolvimento

<details>
<summary>Rodar a demo e as verificações</summary>

Requer [Node.js](https://nodejs.org/) 24 (veja o [`.nvmrc`](.nvmrc)) e npm.

```bash
git clone https://github.com/Plovatto/marea-animations.git
cd marea-animations
npm install
npm run dev
```

Depois abra `http://localhost:5173/demo/`.

| Comando                | Descrição                                                 |
| :--------------------- | :-------------------------------------------------------- |
| `npm run dev`          | Inicia a demo com recarregamento automático               |
| `npm run build`        | Gera a biblioteca e as declarações de tipos               |
| `npm run build:demo`   | Gera o site da demo                                       |
| `npm run lint`         | Roda o ESLint                                             |
| `npm run typecheck`    | Roda a checagem de tipos                                  |
| `npm test`             | Roda os testes                                            |
| `npm run format:check` | Confere a formatação com o Prettier                       |
| `npm run check:dead`   | Procura arquivos e exports sem uso com o knip             |
| `npm run check:dupes`  | Procura código duplicado com o jscpd                      |
| `npm run check:arch`   | Confere as regras de dependência com o dependency-cruiser |

Todo pull request roda essas verificações no [workflow de CI](.github/workflows/ci.yml). Publicar uma release no GitHub roda tudo de novo e publica o pacote no npm com proveniência.

</details>

## Contribuição

Leia o [guia de contribuição](CONTRIBUTING.md) e o [código de conduta](CODE_OF_CONDUCT.md).

## Segurança

Reporte vulnerabilidades como descrito na [política de segurança](SECURITY.md).

## Histórico de versões

As mudanças estão no [changelog](CHANGELOG.md).

## Autoria

Feito por [@Plovatto](https://github.com/Plovatto).

## Licença

Distribuído sob a [licença MIT](LICENSE).
