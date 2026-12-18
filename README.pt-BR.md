# Marea

[English](README.md) · **Português**

Fundos animados em WebGL: seda 3D, gradiente de malha, aurora, metal líquido, linhas fluidas, bolhas de lava, ondas em camadas, dunas de terreno, campos de fluxo e fitas. Zero dependências, tipado, com API vanilla, web component e componente React.

**[Demo ao vivo](https://plovatto.github.io/marea-animations/)**

## Instalação

```bash
npm install @plovatto/marea-animations
```

## Uso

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

## Desenvolvimento

```bash
npm install
npm run dev
```

Depois abra `http://localhost:5173/demo/`. Verificações: `npm run format:check`, `lint`, `typecheck`, `test`, `check:dead`, `check:dupes`, `check:arch` e `build`.

## Licença

MIT
