import type { Plugin } from 'vite'

const SITE = 'https://marea-animations.plovatto.dev'
const PLACEHOLDER = '<meta name="seo-placeholder" />'

interface Locale {
  lang: string
  ogLocale: string
  alternateLocale: string
  title: string
  description: string
  url: string
  image: string
  imageAlt: string
}

const pt: Locale = {
  lang: 'pt-BR',
  ogLocale: 'pt_BR',
  alternateLocale: 'en_US',
  title: 'Marea · fundos animados em WebGL',
  description:
    'Fundos animados e elegantes em WebGL: seda, malha, aurora, líquido, linhas e bolhas. Zero dependências.',
  url: `${SITE}/`,
  image: `${SITE}/og-pt.png`,
  imageAlt: 'Marea: Movimento com toque de seda.',
}

const en: Locale = {
  lang: 'en',
  ogLocale: 'en_US',
  alternateLocale: 'pt_BR',
  title: 'Marea · animated WebGL backgrounds',
  description:
    'Elegant animated WebGL backgrounds: silk, mesh, aurora, liquid, lines and blobs. Zero dependencies.',
  url: `${SITE}/en/`,
  image: `${SITE}/og-en.png`,
  imageAlt: 'Marea: Motion that feels like silk.',
}

const IMAGE_WIDTH = 1200
const IMAGE_HEIGHT = 630

function seoTags(locale: Locale): string {
  return [
    `<title>${locale.title}</title>`,
    `<meta name="description" content="${locale.description}" />`,
    `<link rel="canonical" href="${locale.url}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${pt.url}" />`,
    `<link rel="alternate" hreflang="en" href="${en.url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${pt.url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Marea" />',
    `<meta property="og:locale" content="${locale.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${locale.alternateLocale}" />`,
    `<meta property="og:title" content="${locale.title}" />`,
    `<meta property="og:description" content="${locale.description}" />`,
    `<meta property="og:url" content="${locale.url}" />`,
    `<meta property="og:image" content="${locale.image}" />`,
    `<meta property="og:image:width" content="${IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${locale.imageAlt}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${locale.title}" />`,
    `<meta name="twitter:description" content="${locale.description}" />`,
    `<meta name="twitter:image" content="${locale.image}" />`,
  ].join('\n    ')
}

function toEnglish(html: string): string {
  const block = seoTags(pt)
  if (!html.includes(block) || !html.includes(`<html lang="${pt.lang}">`)) {
    throw new Error('localized-seo: could not find the Portuguese markup to translate')
  }
  return html
    .replace(block, seoTags(en))
    .replace(`<html lang="${pt.lang}">`, `<html lang="${en.lang}">`)
    .replaceAll('"./', '"../')
}

export function localizedSeo(): Plugin {
  return {
    name: 'marea-localized-seo',
    enforce: 'post',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(PLACEHOLDER, seoTags(pt)),
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') return
        this.emitFile({
          type: 'asset',
          fileName: 'en/index.html',
          source: toEnglish(String(page.source)),
        })
      },
    },
  }
}
