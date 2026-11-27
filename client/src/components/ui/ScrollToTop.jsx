import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/cn'

export function ScrollToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <button
      type="button"
      aria-label="Back to top"
      className={cn(
        'fixed z-[70] inline-flex h-11 w-11 items-center justify-center rounded-full',
        'border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] shadow-lg',
        'hover:border-[var(--accent)] hover:text-[var(--accent)]',
        'right-4',
      )}
      style={{ bottom: 'calc(var(--bottom-nav-h, 64px) + var(--safe-bottom, 0px) + 4.5rem)' }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
