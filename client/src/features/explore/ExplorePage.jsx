import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dices } from 'lucide-react'
import { brand } from '@/lib/brand'
import { SearchBar } from '@/components/gallery/SearchBar'
import {
  TypeTabs,
  TagChips,
  CategoryChips,
  FilterControls,
  ActiveFilterChips,
} from '@/components/gallery/FilterBar'
import { PromptGallery } from '@/components/gallery/PromptGallery'
import { usePromptList } from '@/hooks/usePrompts'
import { useGalleryFilters } from '@/lib/filterParams'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/seo/Seo'
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo'
import { promptRepository } from '@/repositories'
import { useUiStore } from '@/stores/uiStore'
import { useToast } from '@/components/ui/Toast'
import { trackEvent } from '@/lib/analytics'

export function ExplorePage({ contentType = '' }) {
  const navigate = useNavigate()
  const toast = useToast()
  const [surpriseBusy, setSurpriseBusy] = useState(false)
  const recent = useUiStore((s) => s.recentSearches)
  const addRecent = useUiStore((s) => s.addRecentSearch)
  const { filters, setFilters } = useGalleryFilters({ contentType })
  const effective = {
    ...filters,
    contentType: contentType || filters.contentType || undefined,
  }
  const query = usePromptList(effective)
  const total = query.data?.pages[0]?.total
  const path = contentType === 'image' ? '/images' : contentType === 'video' ? '/videos' : contentType === 'work' ? '/work' : '/'

  const surpriseMe = async () => {
    setSurpriseBusy(true)
    try {
      const data = await promptRepository.listPrompts({
        contentType: contentType || undefined,
        sort: 'curated',
        limit: 48,
      })
      const items = data?.items || []
      if (!items.length) {
        toast.error('No prompts available yet')
        return
      }
      const pick = items[Math.floor(Math.random() * items.length)]
      trackEvent('surprise_me', { prompt_slug: pick.slug })
      navigate(`/prompt/${pick.slug}`)
    } catch {
      toast.error('Could not pick a random prompt')
    } finally {
      setSurpriseBusy(false)
    }
  }

  return (
    <div className="px-3 pt-4 sm:px-4 md:px-6">
      <Seo
        title="AI Photo Editing Prompts for ChatGPT & Gemini"
        description={brand.description}
        path={path}
        jsonLd={[websiteJsonLd(), organizationJsonLd()]}
      />
      <div className="mb-5 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
          AI Photo Editing Prompts for ChatGPT & Gemini
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--muted)] md:text-base">
          {brand.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Button variant="gradient" size="sm" disabled={surpriseBusy} onClick={surpriseMe}>
            <Dices className="h-4 w-4" />
            {surpriseBusy ? 'Picking…' : 'Surprise me'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate('/templates')}>
            Browse templates
          </Button>
        </div>
      </div>

      <div className="mb-4 flex justify-center">
        <TypeTabs active={contentType || 'all'} activeTag={filters.tag} />
      </div>

      <SearchBar
        className="mx-auto mb-3 max-w-2xl"
        value={filters.q}
        onChange={(q) => setFilters({ ...effective, q })}
      />

      {recent.length > 0 && !filters.q && (
        <div className="mx-auto mb-4 flex max-w-2xl flex-wrap items-center justify-center gap-1.5">
          <span className="text-xs text-[var(--muted)]">Recent:</span>
          {recent.slice(0, 5).map((q) => (
            <button
              key={q}
              type="button"
              className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs hover:bg-[var(--accent)]/15"
              onClick={() => {
                addRecent(q)
                setFilters({ ...effective, q })
                navigate(`/search?q=${encodeURIComponent(q)}`)
              }}
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <div className="mb-3">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Tags</p>
        <TagChips
          activeTag={filters.tag}
          onSelect={(tag) => setFilters({ ...effective, tag, category: tag ? '' : filters.category })}
        />
      </div>

      <div className="mb-4">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Categories</p>
        <CategoryChips contentType={contentType || 'all'} activeSlug={filters.category} />
      </div>

      <div className="mb-3 space-y-2">
        <FilterControls
          filters={effective}
          setFilters={(next) => setFilters(next)}
          total={total}
        />
        <ActiveFilterChips filters={effective} setFilters={setFilters} />
      </div>

      <PromptGallery
        query={query}
        emptyAction={
          <Button
            className="mt-4"
            variant="secondary"
            onClick={() =>
              setFilters({
                contentType,
                q: '',
                category: '',
                tag: '',
                tool: '',
                aspect: '',
                requiresReferenceImage: undefined,
                sort: 'curated',
              })
            }
          >
            Reset filters
          </Button>
        }
      />
    </div>
  )
}
