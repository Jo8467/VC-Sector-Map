import Link from 'next/link';
import { NavItem, findNavItem } from '@/lib/navigation';

interface PlaceholderPageProps {
  title: string;
  href: string;
  breadcrumbs: NavItem[];
  missing?: boolean;
}

function Breadcrumb({ breadcrumbs }: { breadcrumbs: NavItem[] }) {
  return (
    <nav className="flex items-center gap-1.5 text-sm mb-6 flex-wrap">
      <Link href="/" className="transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
        Home
      </Link>
      {breadcrumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1.5">
          <svg className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--border)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          {i === breadcrumbs.length - 1 ? (
            <span style={{ color: 'var(--text-primary)' }}>{crumb.title}</span>
          ) : (
            <Link href={crumb.href} className="transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
              {crumb.title}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

export default function PlaceholderPage({ title, href, breadcrumbs, missing }: PlaceholderPageProps) {
  // Find parent item for sibling links
  const parent = breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2] : null;
  const parentNav = parent ? findNavItem(parent.href) : null;
  const siblings = parentNav?.children?.filter((c) => c.href !== href) ?? [];

  return (
    <div className="px-6 py-8 max-w-3xl">
      <Breadcrumb breadcrumbs={breadcrumbs} />

      <div className="flex items-start gap-3 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h1>
            <span
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: 'var(--accent)',
              }}
            >
              {missing ? 'Content missing' : 'Coming soon'}
            </span>
          </div>
          <p className="text-base" style={{ color: 'var(--text-muted)' }}>
            {missing
              ? 'The content file for this page could not be found. Run the parse script to generate content files.'
              : 'Detailed analysis for this sub-sector is being developed. Check back soon.'}
          </p>
        </div>
      </div>

      {/* Empty state illustration */}
      <div
        className="rounded-xl border p-12 text-center mb-8"
        style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: '#1a1a1a', border: '1px solid var(--border)' }}
        >
          <svg className="w-6 h-6" style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        </div>
        <p className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
          Content in development
        </p>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          This section will cover detailed analysis, market data, and key players.
        </p>
      </div>

      {/* Sibling pages */}
      {siblings.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>
            Related pages
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {siblings.map((sibling) => (
              <Link
                key={sibling.href}
                href={sibling.href}
                className="flex items-center justify-between px-4 py-3 rounded-lg border transition-colors"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
              >
                <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  {sibling.title}
                </span>
                <div className="flex items-center gap-2">
                  {!sibling.hasContent && (
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      soon
                    </span>
                  )}
                  <svg className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
