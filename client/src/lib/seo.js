import { brand } from '@/lib/brand'

const SITE = `https://${brand.domain}`

export function absoluteUrl(path = '/') {
  if (!path) return SITE
  if (path.startsWith('http')) return path
  return `${SITE}${path.startsWith('/') ? path : `/${path}`}`
}

export function absoluteAsset(url) {
  if (!url) return absoluteUrl('/favicon.svg')
  if (url.startsWith('http') || url.startsWith('data:')) return url
  if (url.startsWith('/uploads')) return absoluteUrl(url)
  return absoluteUrl(url.startsWith('/') ? url : `/${url}`)
}

function upsertMeta(attr, key, content) {
  if (content == null || content === '') return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(id, data) {
  const scriptId = `jsonld-${id}`
  let el = document.getElementById(scriptId)
  if (!data) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = scriptId
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

/** Apply document SEO tags for the current view. */
export function applySeo({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  noindex = false,
  jsonLd,
} = {}) {
  const fullTitle = title
    ? title.includes(brand.name)
      ? title
      : `${title} | ${brand.name}`
    : `${brand.name} — ${brand.tagline}`
  const desc = description || brand.description
  const url = absoluteUrl(path)
  const img = absoluteAsset(image || '/favicon.svg')

  document.title = fullTitle
  upsertMeta('name', 'description', desc)
  upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
  upsertMeta('name', 'author', brand.name)
  upsertMeta('name', 'theme-color', '#101018')

  upsertLink('canonical', url)

  upsertMeta('property', 'og:site_name', brand.name)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:title', fullTitle)
  upsertMeta('property', 'og:description', desc)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:image', img)
  upsertMeta('property', 'og:locale', 'en_IN')

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', fullTitle)
  upsertMeta('name', 'twitter:description', desc)
  upsertMeta('name', 'twitter:image', img)

  if (Array.isArray(jsonLd)) {
    upsertJsonLd('page', {
      '@context': 'https://schema.org',
      '@graph': jsonLd.map((item) => {
        if (!item || typeof item !== 'object') return item
        const { '@context': _ctx, ...rest } = item
        return rest
      }),
    })
  } else {
    upsertJsonLd('page', jsonLd || null)
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: brand.name,
    url: SITE,
    description: brand.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    url: SITE,
    email: brand.supportEmail,
    logo: absoluteUrl('/favicon.svg'),
    sameAs: Object.values(brand.social || {}).filter(Boolean),
  }
}

export function promptJsonLd(prompt, path) {
  if (!prompt) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: prompt.title,
    description: prompt.shortDescription || brand.description,
    url: absoluteUrl(path),
    image: absoluteAsset(prompt.preview?.url),
    datePublished: prompt.publishedAt || undefined,
    dateModified: prompt.updatedAt || undefined,
    keywords: Array.isArray(prompt.tags) ? prompt.tags.join(', ') : undefined,
    author: { '@type': 'Organization', name: brand.name },
    isAccessibleForFree: true,
  }
}
