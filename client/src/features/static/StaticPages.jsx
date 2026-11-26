import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { brand } from '@/lib/brand'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Label } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import { promptRepository } from '@/repositories'
import { Seo } from '@/components/seo/Seo'
import { getGaMeasurementId } from '@/lib/analytics'

const updated = '26 November 2026'
const siteUrl = `https://${brand.domain}`

export function AboutPage() {
  return (
    <Page
      title="About Us"
      description={`Learn about ${brand.name} — free AI photo prompts for ChatGPT, Gemini, and more.`}
    >
      <p>
        <strong>{brand.name}</strong> ({brand.domain}) is a free prompt discovery platform that helps
        creators find ready-to-use AI photo editing prompts for tools like ChatGPT, Gemini, Midjourney,
        and similar image generators.
      </p>
      <p>
        Browse prompts by category, festival, aesthetic, or collection. Copy a prompt, personalize it,
        and paste it into your preferred AI tool with your photo reference.
      </p>
      <h2 className="font-display text-lg font-semibold pt-2">What we offer</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Curated AI photo prompt templates (image-focused)</li>
        <li>Category and collection browsing</li>
        <li>Copy-ready prompts with optional variables</li>
        <li>Mobile-friendly browsing experience</li>
      </ul>
      <h2 className="font-display text-lg font-semibold pt-2">Operator</h2>
      <p className="text-sm">
        Website: <a className="text-[var(--accent)] underline" href={siteUrl}>{brand.domain}</a>
        <br />
        Contact: <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
      </p>
      <p className="text-sm text-[var(--muted)]">
        {brand.name} is not affiliated with OpenAI, Google, Midjourney, or other AI providers mentioned
        on this site.
      </p>
    </Page>
  )
}

export function ContactPage() {
  const toast = useToast()
  const { register, handleSubmit, reset } = useForm()
  return (
    <Page
      title="Contact Us"
      description={`Contact ${brand.name} support at ${brand.supportEmail}.`}
    >
      <p>
        Have a question, partnership idea, copyright concern, or feedback? Reach us using the details
        below. We aim to reply within 2–3 business days.
      </p>
      <div className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-4 text-sm">
        <p>
          <strong>Email:</strong>{' '}
          <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>
            {brand.supportEmail}
          </a>
        </p>
        <p className="mt-1">
          <strong>Website:</strong>{' '}
          <a className="text-[var(--accent)] underline" href={siteUrl}>{siteUrl}</a>
        </p>
        <p className="mt-1">
          <strong>Subject tips:</strong> Privacy request · Copyright · Bug report · Business inquiry
        </p>
      </div>
      <h2 className="font-display text-lg font-semibold pt-2">Quick message</h2>
      <p className="text-sm text-[var(--muted)]">
        This form opens your email app with a pre-filled message to {brand.supportEmail}.
      </p>
      <form
        className="max-w-md space-y-3"
        onSubmit={handleSubmit((data) => {
          const subject = encodeURIComponent(`[${brand.name}] Contact from ${data.email || 'visitor'}`)
          const body = encodeURIComponent(`${data.message || ''}\n\n—\nFrom: ${data.email || ''}`)
          window.location.href = `mailto:${brand.supportEmail}?subject=${subject}&body=${body}`
          toast.success('Opening your email app…')
          reset()
        })}
      >
        <div>
          <Label htmlFor="email">Your email</Label>
          <Input id="email" type="email" required {...register('email')} />
        </div>
        <div>
          <Label htmlFor="msg">Message</Label>
          <Textarea id="msg" required {...register('message')} />
        </div>
        <Button type="submit">Send email</Button>
      </form>
    </Page>
  )
}

export function PrivacyPage() {
  const gaId = getGaMeasurementId()
  return (
    <Page
      title="Privacy Policy"
      description={`Privacy Policy for ${brand.name} (${brand.domain}) — data, cookies, and analytics.`}
    >
      <p className="text-sm text-[var(--muted)]">Last updated: {updated}</p>
      <p>
        This Privacy Policy explains how <strong>{brand.name}</strong> (“we”, “us”) collects, uses, and
        protects information when you visit {siteUrl}.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">1. Information we collect</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>
          <strong>Account data</strong> — if you register: email, display name, and hashed password.
        </li>
        <li>
          <strong>Usage data</strong> — pages viewed, prompts opened/copied (when logged analytics are enabled).
        </li>
        <li>
          <strong>Device/browser data</strong> — via analytics (approximate location, device type, browser),
          if you accept analytics cookies.
        </li>
        <li>
          <strong>Local storage</strong> — theme preference, saved prompts, cookie consent choice, and similar
          client-side settings stored in your browser.
        </li>
        <li>
          <strong>Uploaded images</strong> — if you upload preview images in Admin, files are stored on our
          hosting to display prompts.
        </li>
      </ul>

      <h2 className="font-display text-lg font-semibold pt-2">2. How we use information</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Operate and improve {brand.name}</li>
        <li>Authenticate users and protect accounts</li>
        <li>Measure traffic and content performance (Google Analytics, with consent)</li>
        <li>Respond to support and legal requests</li>
      </ul>

      <h2 className="font-display text-lg font-semibold pt-2">3. Cookies & analytics</h2>
      <p className="text-sm">
        We use essential cookies/local storage for site functionality and optional analytics cookies.
        Google Analytics 4 may be used when you accept analytics
        {gaId ? ` (Measurement ID ${gaId})` : ''}. See our{' '}
        <Link className="text-[var(--accent)] underline" to="/cookies">Cookie Policy</Link>.
      </p>
      <p className="text-sm">
        Google’s policies:{' '}
        <a className="text-[var(--accent)] underline" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          Google Privacy Policy
        </a>
        .
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">4. Sharing</h2>
      <p className="text-sm">
        We do not sell personal data. We may share data with hosting/analytics providers who process it on
        our behalf, or when required by law.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">5. Data retention</h2>
      <p className="text-sm">
        Account data is kept while your account is active. Analytics data follows Google Analytics retention
        settings. You may clear browser local storage anytime.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">6. Your rights</h2>
      <p className="text-sm">
        Depending on applicable law (including India’s DPDP Act where relevant), you may request access,
        correction, or deletion of your account data by emailing{' '}
        <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>
          {brand.supportEmail}
        </a>
        .
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">7. Children</h2>
      <p className="text-sm">
        {brand.name} is not directed at children under 13. If you believe a child provided data, contact us
        to remove it.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">8. Contact</h2>
      <p className="text-sm">
        Privacy questions: <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
      </p>
    </Page>
  )
}

export function TermsPage() {
  return (
    <Page
      title="Terms & Conditions"
      description={`Terms of use for ${brand.name} (${brand.domain}).`}
    >
      <p className="text-sm text-[var(--muted)]">Last updated: {updated}</p>
      <p>
        By accessing {siteUrl}, you agree to these Terms & Conditions. If you do not agree, please do not
        use the site.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">1. Service description</h2>
      <p className="text-sm">
        {brand.name} provides browsing and copying of AI prompt templates for personal and creative use.
        We do not generate AI images on your behalf unless a feature clearly states otherwise.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">2. Acceptable use</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>Do not use prompts to create illegal, harmful, or abusive content</li>
        <li>Do not attempt to break, scrape abusively, or disrupt the service</li>
        <li>Do not upload malware or infringing content via admin/upload tools</li>
        <li>Respect third-party AI provider terms when you use their products</li>
      </ul>

      <h2 className="font-display text-lg font-semibold pt-2">3. Intellectual property</h2>
      <p className="text-sm">
        Site design, branding, and original prompt text belong to {brand.name} or its licensors. Preview
        images may be illustrative stock or user-uploaded assets; see attributions where shown. You may
        use prompts for your own creations, but you may not wholesale republish our catalog as your own
        product without permission.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">4. AI outputs disclaimer</h2>
      <p className="text-sm">
        AI tools can produce unexpected results. You are responsible for how you use prompts and any
        content you generate. See our{' '}
        <Link className="text-[var(--accent)] underline" to="/disclaimer">Disclaimer</Link>.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">5. Accounts</h2>
      <p className="text-sm">
        You are responsible for keeping login credentials secure. We may suspend accounts that violate
        these terms.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">6. Availability</h2>
      <p className="text-sm">
        The service is provided “as is” without warranties of uninterrupted availability or fitness for a
        particular purpose.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">7. Limitation of liability</h2>
      <p className="text-sm">
        To the maximum extent permitted by law, {brand.name} is not liable for indirect or consequential
        damages arising from use of the site or third-party AI tools.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">8. Changes</h2>
      <p className="text-sm">
        We may update these Terms. Continued use after changes means you accept the updated Terms.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">9. Contact</h2>
      <p className="text-sm">
        <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
      </p>
    </Page>
  )
}

export function CookiesPage() {
  return (
    <Page
      title="Cookie Policy"
      description={`Cookie Policy for ${brand.name} — essential cookies and Google Analytics.`}
    >
      <p className="text-sm text-[var(--muted)]">Last updated: {updated}</p>
      <p>
        This Cookie Policy explains how {brand.name} uses cookies and similar technologies on {siteUrl}.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">1. What are cookies?</h2>
      <p className="text-sm">
        Cookies are small text files stored on your device. We also use browser localStorage for preferences
        and consent choices.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">2. Cookies we use</h2>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>
          <strong>Essential</strong> — authentication session, security, cookie-consent preference, theme,
          and basic site operation.
        </li>
        <li>
          <strong>Analytics (optional)</strong> — Google Analytics 4 cookies/identifiers to measure visits
          and popular pages, only if you click “Accept analytics”.
        </li>
      </ul>

      <h2 className="font-display text-lg font-semibold pt-2">3. Managing cookies</h2>
      <p className="text-sm">
        You can accept or reject analytics via our consent banner. You can also clear site data in your
        browser settings. Rejecting analytics does not block essential site features.
      </p>
      <p className="text-sm">
        To reset your choice, clear site data for {brand.domain} and reload the page.
      </p>

      <h2 className="font-display text-lg font-semibold pt-2">4. More information</h2>
      <p className="text-sm">
        See our <Link className="text-[var(--accent)] underline" to="/privacy">Privacy Policy</Link> or
        email <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>.
      </p>
    </Page>
  )
}

export function DisclaimerPage() {
  return (
    <Page
      title="Disclaimer"
      description={`Legal disclaimer for ${brand.name} — AI outputs, third-party tools, and content.`}
    >
      <p className="text-sm text-[var(--muted)]">Last updated: {updated}</p>
      <p>
        The information and prompts on {brand.name} are for general creative guidance only.
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li>
          We do not guarantee specific AI results. Outputs depend on the third-party AI tool you use.
        </li>
        <li>
          Brand names such as ChatGPT, Gemini, Midjourney, etc. are trademarks of their respective owners.
          Mentions are for identification only.
        </li>
        <li>
          Preview images are illustrative or user-provided and may not represent final AI output.
        </li>
        <li>
          You are responsible for complying with applicable laws and AI provider policies when generating
          or publishing content.
        </li>
      </ul>
      <p className="text-sm">
        Questions: <a className="text-[var(--accent)] underline" href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
      </p>
    </Page>
  )
}

export function SitemapPage() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/templates', label: 'Templates' },
    { to: '/categories', label: 'Categories' },
    { to: '/collections', label: 'Collections' },
    { to: '/trending', label: 'Trending' },
    { to: '/search', label: 'Search' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact Us' },
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms & Conditions' },
    { to: '/cookies', label: 'Cookie Policy' },
    { to: '/disclaimer', label: 'Disclaimer' },
    { to: '/submit', label: 'Submit a prompt' },
  ]
  return (
    <Page
      title="Sitemap"
      description={`HTML sitemap for ${brand.name} — browse main pages and policies.`}
    >
      <p className="text-sm">
        Prefer the machine-readable sitemap for crawlers:{' '}
        <a className="text-[var(--accent)] underline" href={`${siteUrl}/sitemap.xml`}>
          {siteUrl}/sitemap.xml
        </a>
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.to}>
            <Link className="text-[var(--accent)] underline" to={l.to}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function SubmitPage() {
  const toast = useToast()
  const schema = z.object({
    title: z.string().min(3),
    promptTemplate: z.string().min(20),
    contentType: z.enum(['image', 'video', 'work']),
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(schema), defaultValues: { contentType: 'image' } })

  return (
    <Page title="Submit a prompt" noindex>
      <p className="mb-4 text-sm text-[var(--muted)]">
        Suggest a prompt for review. For copyright or takedown requests, email {brand.supportEmail}.
      </p>
      <form
        className="max-w-lg space-y-3"
        onSubmit={handleSubmit(async (data) => {
          await promptRepository.createPrompt({
            ...data,
            shortDescription: 'Community submission (draft)',
            categoryId: 'cat_cinematic',
            status: 'pending',
            usageSteps: { en: ['Await review'], hi: ['समीक्षा की प्रतीक्षा'] },
            tips: { en: [], hi: [] },
            tags: ['submission'],
          })
          toast.success('Submitted for review')
          reset()
        })}
      >
        <div>
          <Label>Title</Label>
          <Input {...register('title')} />
          {errors.title && <p className="text-sm text-[var(--danger)]">{errors.title.message}</p>}
        </div>
        <div>
          <Label>Type</Label>
          <select className="w-full min-h-11 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-3" {...register('contentType')}>
            <option value="image">Image</option>
            <option value="video">Video</option>
            <option value="work">Work</option>
          </select>
        </div>
        <div>
          <Label>Prompt</Label>
          <Textarea {...register('promptTemplate')} />
          {errors.promptTemplate && (
            <p className="text-sm text-[var(--danger)]">{errors.promptTemplate.message}</p>
          )}
        </div>
        <Button type="submit" variant="gradient">
          Submit for review
        </Button>
      </form>
    </Page>
  )
}

export function NotFoundPage() {
  return (
    <div className="px-4 py-20 text-center">
      <Seo title="Page not found" description="That page doesn’t exist on FindMyPrompt." path="/404" noindex />
      <h1 className="font-display text-3xl font-bold">404</h1>
      <p className="mt-2 text-[var(--muted)]">That page doesn’t exist.</p>
      <Button asChild className="mt-6">
        <Link to="/">Back to Explore</Link>
      </Button>
    </div>
  )
}

const PAGE_META = {
  'About Us': { path: '/about' },
  'Contact Us': { path: '/contact' },
  'Privacy Policy': { path: '/privacy' },
  'Terms & Conditions': { path: '/terms' },
  'Cookie Policy': { path: '/cookies' },
  Disclaimer: { path: '/disclaimer' },
  Sitemap: { path: '/sitemap' },
  'Submit a prompt': { path: '/submit', noindex: true },
}

function Page({ title, children, description, noindex = false }) {
  const meta = PAGE_META[title] || { path: '/' }
  return (
    <article className="mx-auto max-w-2xl px-3 py-6 sm:px-4 md:px-6">
      <Seo
        title={title}
        description={description || `${title} — ${brand.name}. ${brand.description}`}
        path={meta.path}
        noindex={noindex || meta.noindex}
      />
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      <div className="prose-fmp mt-4 space-y-3 text-[var(--fg)]/90 leading-relaxed">{children}</div>
    </article>
  )
}
