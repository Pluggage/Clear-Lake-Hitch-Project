import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { LAST_CHECKED, projectGroups, type Project, type Status } from './projects-data'

export const metadata: Metadata = {
  title: 'Funded Projects',
  description:
    'Funded projects helping the Clear Lake hitch and Clear Lake: who leads each one, who pays for it, how much, where it stands, and the source.',
  alternates: { canonical: '/projects' },
}

const statusStyle: Record<Status, string> = {
  Underway: 'bg-emerald-100 text-emerald-900',
  Planning: 'bg-sky-100 text-sky-900',
  Funded: 'bg-slate-200 text-slate-800',
  'Awaiting contract': 'bg-amber-100 text-amber-900',
  'Not started': 'bg-amber-100 text-amber-900',
}

const statusMeaning: { status: Status; meaning: string }[] = [
  { status: 'Underway', meaning: 'work, land buying, or monitoring has started' },
  { status: 'Planning', meaning: 'studies, design, or permits' },
  { status: 'Funded', meaning: 'money awarded, current progress not confirmed' },
  { status: 'Awaiting contract', meaning: 'approved, grant contract not signed when last reported' },
  { status: 'Not started', meaning: 'money awarded, but work has not begun' },
]

function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyle[status]}`}>
      {status}
    </span>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const facts = [
    { label: 'Lead', value: project.lead },
    { label: 'Funder', value: project.funder },
    { label: 'Amount', value: project.amount ?? 'Not confirmed' },
    { label: 'Status', value: project.statusDetail },
  ]
  return (
    <li className="rounded-xl border border-[var(--border-color)] bg-white p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-2">
        <h3 className="text-lg font-bold leading-snug" style={{ color: 'var(--lake-dark)' }}>
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-[680px]">{project.summary}</p>
      <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xs font-semibold text-muted-foreground">{fact.label}</dt>
            <dd className={fact.value === 'Not confirmed' ? 'text-muted-foreground' : 'text-foreground'}>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 pt-3 border-t border-[var(--border-color)] text-sm flex flex-wrap gap-x-4 gap-y-1">
        <span className="text-muted-foreground">{project.sources.length > 1 ? 'Sources:' : 'Source:'}</span>
        {project.sources.map((source) => (
          <a
            key={source.href}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:underline"
            style={{ color: 'var(--lake)' }}
          >
            {source.label} <span aria-hidden="true">&#8599;</span>
          </a>
        ))}
      </p>
    </li>
  )
}

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main id="main" role="main" className="bg-background">
        <section className="bg-[var(--lake-dark)] text-white px-4 md:px-8 py-14">
          <div className="max-w-[820px] mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Funded projects</h1>
            <p className="text-white/80 leading-relaxed max-w-[640px]">
              Tribes, agencies, and local groups are working to help the Clear Lake hitch and the lake it lives in.
              This page lists who leads each project, who pays for it, how much, and where it stands.
            </p>
            <p className="text-white/70 text-sm mt-4">Last checked {LAST_CHECKED}</p>
          </div>
        </section>

        <div className="max-w-[820px] mx-auto px-4 md:px-8 py-12 space-y-12">
          <section aria-label="How to read this page">
            <nav aria-label="Project groups" className="flex flex-wrap gap-2 mb-6">
              {projectGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-[var(--border-color)] bg-white px-4 py-2 text-sm font-medium hover:border-[var(--lake)]"
                  style={{ color: 'var(--lake)' }}
                >
                  {group.title} ({group.projects.length})
                </a>
              ))}
            </nav>
            <ul className="space-y-1.5 text-sm text-muted-foreground mb-5">
              {statusMeaning.map((item) => (
                <li key={item.status}>
                  <StatusBadge status={item.status} /> <span className="ml-1">{item.meaning}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Amounts come from the linked sources. Statuses come from those sources or from local agency staff. &ldquo;Not
              confirmed&rdquo; means we found no public source for it. This list may be missing projects.{' '}
              <Link href="/about" className="underline" style={{ color: 'var(--lake)' }}>
                Send us a correction or addition
              </Link>
              .
            </p>
          </section>

          {projectGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-20">
              <h2 id={`${group.id}-title`} className="text-2xl font-bold mb-1" style={{ color: 'var(--lake-dark)' }}>
                {group.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{group.intro}</p>
              <ul className="space-y-4">
                {group.projects.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </ul>
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--lake-dark)' }}>
              Yearly surveys and fish rescues
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Spawner counts, lake surveys, and hitch rescues also happen every year. See{' '}
              <Link href="/#health" className="underline" style={{ color: 'var(--lake)' }}>what&apos;s being done</Link>,{' '}
              <Link href="/#involved" className="underline" style={{ color: 'var(--lake)' }}>how to help</Link>, or the
              survey reports in the{' '}
              <Link href="/archive" className="underline" style={{ color: 'var(--lake)' }}>Hitch Archive</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
