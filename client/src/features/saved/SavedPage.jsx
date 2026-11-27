import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Download, Trash2 } from 'lucide-react'
import { promptRepository } from '@/repositories'
import { useBookmarkStore } from '@/stores/bookmarkStore'
import { PromptCard } from '@/components/gallery/PromptCard'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Seo } from '@/components/seo/Seo'
import { useToast } from '@/components/ui/Toast'
import { brand } from '@/lib/brand'

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function SavedPage() {
  const toast = useToast()
  const ids = useBookmarkStore((s) => s.ids)
  const collections = useBookmarkStore((s) => s.collections)
  const createCollection = useBookmarkStore((s) => s.createCollection)
  const deleteCollection = useBookmarkStore((s) => s.deleteCollection)
  const renameCollection = useBookmarkStore((s) => s.renameCollection)
  const clearAll = useBookmarkStore((s) => s.clearAll)
  const [name, setName] = useState('')

  const { data: prompts = [] } = useQuery({
    queryKey: ['saved-prompts', ids],
    queryFn: async () => {
      const list = await Promise.all(ids.map((id) => promptRepository.getPromptById(id)))
      return list.filter(Boolean)
    },
  })

  const byCollection = useMemo(() => collections, [collections])

  const exportTxt = () => {
    if (!prompts.length) {
      toast.error('Nothing to export')
      return
    }
    const text = prompts
      .map(
        (p, i) =>
          `${i + 1}. ${p.title}\n${p.shortDescription || ''}\nURL: https://${brand.domain}/prompt/${p.slug}\n\n${p.promptTemplate}\n\n---\n`,
      )
      .join('\n')
    downloadBlob(`findmyprompt-saved-${Date.now()}.txt`, text, 'text/plain;charset=utf-8')
    toast.success('Exported TXT')
  }

  const exportJson = () => {
    if (!prompts.length) {
      toast.error('Nothing to export')
      return
    }
    const payload = prompts.map((p) => ({
      title: p.title,
      slug: p.slug,
      url: `https://${brand.domain}/prompt/${p.slug}`,
      shortDescription: p.shortDescription,
      promptTemplate: p.promptTemplate,
      negativePrompt: p.negativePrompt,
      tags: p.tags,
      supportedTools: p.supportedTools,
    }))
    downloadBlob(
      `findmyprompt-saved-${Date.now()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json',
    )
    toast.success('Exported JSON')
  }

  return (
    <div className="px-3 py-4 sm:px-4 md:px-6">
      <Seo
        title="Saved prompts"
        description="Your saved FindMyPrompt bookmarks on this device."
        path="/saved"
        noindex
      />
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="font-display text-2xl font-bold">Saved</h1>
        <Badge tone="demo" className="normal-case">
          On this device
        </Badge>
      </div>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Bookmarks stay in this browser. Export a backup anytime.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={exportTxt} disabled={!prompts.length}>
          <Download className="h-3.5 w-3.5" /> Export TXT
        </Button>
        <Button size="sm" variant="secondary" onClick={exportJson} disabled={!prompts.length}>
          <Download className="h-3.5 w-3.5" /> Export JSON
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={!ids.length}
          onClick={() => {
            if (!confirm('Clear all saved prompts on this device?')) return
            clearAll()
            toast.success('Saved list cleared')
          }}
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear all
        </Button>
      </div>

      <section className="mt-6">
        <h2 className="font-display text-lg font-semibold">Bookmarks ({prompts.length})</h2>
        {prompts.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--muted)]">No saved prompts yet.</p>
        ) : (
          <div className="masonry mt-4">
            {prompts.map((p) => (
              <PromptCard key={p.id} prompt={p} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold">Your collections</h2>
        <div className="mt-3 flex gap-2">
          <Input placeholder="New collection name" value={name} onChange={(e) => setName(e.target.value)} />
          <Button
            onClick={() => {
              if (!name.trim()) return
              createCollection(name.trim())
              setName('')
            }}
          >
            Create
          </Button>
        </div>
        <ul className="mt-4 space-y-3">
          {byCollection.map((c) => (
            <li key={c.id} className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="flex items-center gap-2">
                <Input
                  value={c.name}
                  onChange={(e) => renameCollection(c.id, e.target.value)}
                  className="font-semibold"
                />
                <Button variant="ghost" onClick={() => deleteCollection(c.id)}>
                  Delete
                </Button>
              </div>
              <p className="mt-1 text-xs text-[var(--muted)]">{c.promptIds.length} prompts</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
