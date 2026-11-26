import { useEffect } from 'react'
import { applySeo } from '@/lib/seo'

/** Declares page SEO (title, description, OG, canonical, JSON-LD). */
export function Seo(props) {
  useEffect(() => {
    applySeo(props)
  }, [
    props.title,
    props.description,
    props.path,
    props.image,
    props.type,
    props.noindex,
    JSON.stringify(props.jsonLd || null),
  ])

  return null
}
