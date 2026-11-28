/**
 * Absolute site URL (no trailing slash) for metadata, the sitemap, structured data and email links.
 * NEXT_PUBLIC_SITE_URL wins; otherwise Netlify's own `URL` (the site's main address, set automatically
 * at build and run time), so links never point at localhost on a deploy.
 */
export function siteUrl(): string {
  for (const raw of [process.env.NEXT_PUBLIC_SITE_URL, process.env.URL]) {
    // Tolerate a value pasted into Netlify with quotes or spaces, or without https://.
    let value = raw
      ?.trim()
      .replace(/^(['"])(.*)\1$/, '$2')
      .trim()
    if (!value) continue
    if (!/^https?:\/\//i.test(value)) value = `https://${value}`
    try {
      return new URL(value).origin
    } catch {
      // Not a web address: try the next one rather than failing the whole build.
    }
  }
  return 'http://localhost:3000'
}

/** `/shop/x` or an already absolute URL → absolute URL on this site. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl()}/`).toString()
}

/** The generated share picture (src/app/opengraph-image.tsx), for metadata `openGraph.images`. */
export const defaultShareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Pharmacy logo, name and location',
}

/**
 * NEXT_PUBLIC_PREVIEW_MODE=true keeps search engines out (noindex + robots.txt) while the site runs
 * on its temporary netlify.app address. Remove the variable once the real domain is connected.
 */
export const isPreviewSite = process.env.NEXT_PUBLIC_PREVIEW_MODE === 'true'
