const DARK_TEXT_MIN_MEAN = 0.55
const MIN_ACCENT_LUMINANCE = 0.08
const FALLBACK_ACCENTS = ['#6fd3d9', '#f3c86e']

type Tone = 'light' | 'dark'

function channelLuminance(value: number): number {
  const channel = value / 255
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}

function hexLuminance(hex: string): number {
  const digits = hex.replace('#', '')
  const full = digits.length === 3 ? [...digits].map((digit) => digit + digit).join('') : digits
  const [r = 0, g = 0, b = 0] = [0, 2, 4].map((start) =>
    channelLuminance(Number.parseInt(full.slice(start, start + 2), 16)),
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function toneFor(colors: readonly string[]): Tone {
  if (!colors.length) return 'light'
  const mean = colors.reduce((sum, color) => sum + hexLuminance(color), 0) / colors.length
  return mean > DARK_TEXT_MIN_MEAN ? 'dark' : 'light'
}

export function applyTone(colors: readonly string[], targets: HTMLElement[]): void {
  const tone = toneFor(colors)
  for (const target of targets) {
    if (target.dataset.tone !== tone) target.dataset.tone = tone
  }
}

export function accentStops(colors: readonly string[]): string[] {
  const visible = colors.filter((color) => hexLuminance(color) >= MIN_ACCENT_LUMINANCE)
  if (visible.length >= 2) return visible
  const lightest = [...colors].sort((a, b) => hexLuminance(b) - hexLuminance(a))[0]
  return lightest ? [lightest, lightest] : FALLBACK_ACCENTS
}
