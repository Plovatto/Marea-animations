import { Marea } from './marea'
import { ATTRIBUTE_NAMES, parseAttribute } from './options/normalize'
import type { MareaInput } from './options/types'

const STYLES = `:host{display:block;position:relative;overflow:hidden;contain:strict}canvas{position:absolute;inset:0;width:100%;height:100%;display:block}`

export class MareaGradientElement extends HTMLElement {
  static observedAttributes = ATTRIBUTE_NAMES
  private instance: Marea | null = null

  get marea(): Marea | null {
    return this.instance
  }

  connectedCallback(): void {
    if (this.instance) return
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${STYLES}</style><canvas part="canvas" aria-hidden="true"></canvas>`
    const canvas = root.querySelector('canvas') as HTMLCanvasElement
    this.instance = new Marea(canvas, this.readAll())
  }

  disconnectedCallback(): void {
    this.instance?.destroy()
    this.instance = null
  }

  attributeChangedCallback(name: string, previous: string | null, value: string | null): void {
    if (!this.instance || previous === value) return
    this.instance.set(name === 'preset' ? this.readAll() : parseAttribute(name, value))
  }

  private readAll(): MareaInput {
    const input: MareaInput = {}
    const preset = this.getAttribute('preset')
    if (preset) input.preset = preset
    for (const name of ATTRIBUTE_NAMES) {
      if (name !== 'preset') Object.assign(input, parseAttribute(name, this.getAttribute(name)))
    }
    return input
  }
}

export function defineMareaElement(tag = 'marea-gradient'): void {
  if (!customElements.get(tag)) customElements.define(tag, class extends MareaGradientElement {})
}

defineMareaElement()

declare global {
  interface HTMLElementTagNameMap {
    'marea-gradient': MareaGradientElement
  }
}
