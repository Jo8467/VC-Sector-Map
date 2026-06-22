'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { NavItem } from '@/lib/navigation';

interface TocEntry {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function extractToc(content: string): TocEntry[] {
  const lines = content.split('\n');
  const toc: TocEntry[] = [];
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      toc.push({ id: slugify(text), text, level: 2 });
    }
  }
  return toc;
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

export default function MarkdownPage({
  content,
  breadcrumbs,
}: {
  content: string;
  title: string;
  breadcrumbs: NavItem[];
}) {
  const toc = extractToc(content);

  // Custom heading renderer that adds IDs
  const components = {
    h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const text = typeof children === 'string' ? children : String(children ?? '');
      const id = slugify(text);
      return <h1 id={id} {...props}>{children}</h1>;
    },
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const text = typeof children === 'string' ? children : String(children ?? '');
      const id = slugify(text);
      return <h2 id={id} {...props}>{children}</h2>;
    },
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
      const text = typeof children === 'string' ? children : String(children ?? '');
      const id = slugify(text);
      return <h3 id={id} {...props}>{children}</h3>;
    },
    a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined} {...props}>
        {children}
      </a>
    ),
    // Override hr to not render (we handle section dividers via h2 borders)
    hr: () => null,
  };

  return (
    <div className="flex min-h-screen">
      {/* Main content */}
      <div className="flex-1 min-w-0 px-6 py-8 xl:pr-4 max-w-4xl">
        <Breadcrumb breadcrumbs={breadcrumbs} />
        <div className="prose">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={components as Parameters<typeof ReactMarkdown>[0]['components']}
          >
            {content}
          </ReactMarkdown>
        </div>
      </div>

      {/* TOC — right sidebar, xl screens only */}
      {toc.length > 0 && (
        <aside
          className="hidden xl:block flex-shrink-0 py-8 pl-4 pr-6"
          style={{ width: '220px' }}
        >
          <div
            className="sticky top-8"
            style={{ maxHeight: 'calc(100vh - 4rem)', overflowY: 'auto' }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wider mb-3"
              style={{ color: 'var(--text-muted)', opacity: 0.7 }}
            >
              On this page
            </div>
            <nav className="space-y-1">
              {toc.map((entry) => (
                <a
                  key={entry.id}
                  href={`#${entry.id}`}
                  className="block text-xs leading-snug py-1 transition-colors hover:text-white"
                  style={{
                    color: 'var(--text-muted)',
                    borderLeft: '1px solid var(--border)',
                    paddingLeft: entry.level === 3 ? '1.25rem' : '0.75rem',
                  }}
                >
                  {entry.text}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      )}
    </div>
  );
}
