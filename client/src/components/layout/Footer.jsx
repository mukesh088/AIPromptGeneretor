import { Link } from 'react-router-dom'
import { brand } from '@/lib/brand'
import { footerNav, legalNav } from '@/lib/nav'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-[var(--accent)]">{brand.name}</p>
          <p className="mt-1 text-xs text-[var(--muted)]">{brand.domain}</p>
          <p className="mt-2 text-sm text-[var(--muted)]">{brand.description}</p>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Explore</p>
          <ul className="space-y-1.5 text-sm text-[var(--muted)]">
            {footerNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Legal</p>
          <ul className="space-y-1.5 text-sm text-[var(--muted)]">
            {legalNav.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Contact</p>
          <p className="text-sm text-[var(--muted)]">
            <a className="hover:text-[var(--accent)]" href={`mailto:${brand.supportEmail}`}>
              {brand.supportEmail}
            </a>
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
            <li>
              <a className="hover:text-[var(--accent)]" href={`https://${brand.domain}/sitemap.xml`}>
                XML Sitemap
              </a>
            </li>
            <li>
              <Link to="/sitemap">HTML Sitemap</Link>
            </li>
            <li>
              <a className="hover:text-[var(--accent)]" href="/robots.txt">
                robots.txt
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-4 text-center text-xs text-[var(--muted)] sm:px-6">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  )
}
