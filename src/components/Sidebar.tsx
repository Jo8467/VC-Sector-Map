'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { navigation, NavItem } from '@/lib/navigation';

function NavItemComponent({
  item,
  depth = 0,
  pathname,
}: {
  item: NavItem;
  depth?: number;
  pathname: string;
}) {
  const isActive = pathname === item.href;
  const isParentOfActive = item.children?.some(
    (child) =>
      pathname === child.href ||
      child.children?.some((gc) => pathname === gc.href || gc.children?.some((ggc) => pathname === ggc.href))
  );

  const [open, setOpen] = useState(isActive || !!isParentOfActive);

  useEffect(() => {
    if (isActive || isParentOfActive) setOpen(true);
  }, [pathname, isActive, isParentOfActive]);

  const hasChildren = item.children && item.children.length > 0;

  const paddingLeft = depth === 0 ? '0.75rem' : depth === 1 ? '1.25rem' : depth === 2 ? '1.875rem' : '2.5rem';

  if (depth === 0) {
    // Top-level sector: collapsible header
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between py-2 px-3 rounded-md text-sm font-semibold transition-colors hover:bg-[#1a1a1a] group"
          style={{ color: isActive ? 'var(--accent)' : 'var(--text-primary)' }}
        >
          <span>{item.title}</span>
          <svg
            className="w-3.5 h-3.5 transition-transform flex-shrink-0"
            style={{
              transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
              color: 'var(--text-muted)',
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
        {open && hasChildren && (
          <div className="mt-0.5 mb-1">
            {item.children!.map((child) => (
              <NavItemComponent
                key={child.href}
                item={child}
                depth={1}
                pathname={pathname}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center">
        <Link
          href={item.href}
          className="flex-1 flex items-center justify-between py-1.5 rounded-md text-sm transition-colors hover:bg-[#1a1a1a] group"
          style={{
            paddingLeft,
            paddingRight: '0.75rem',
            color: isActive ? 'var(--accent)' : 'var(--text-muted)',
            fontWeight: isActive ? '500' : '400',
            background: isActive ? 'rgba(99,102,241,0.08)' : undefined,
          }}
          onClick={hasChildren ? () => setOpen((o) => !o) : undefined}
        >
          <span className="leading-snug">{item.title}</span>
          {hasChildren && (
            <svg
              className="w-3 h-3 ml-1 transition-transform flex-shrink-0"
              style={{
                transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
                color: 'var(--text-muted)',
              }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </Link>
        {hasChildren && (
          <button
            onClick={(e) => { e.preventDefault(); setOpen((o) => !o); }}
            className="p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Toggle"
          />
        )}
      </div>
      {open && hasChildren && (
        <div>
          {item.children!.map((child) => (
            <NavItemComponent
              key={child.href}
              item={child}
              depth={depth + 1}
              pathname={pathname}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }: { mobileOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname();

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <div className="px-3 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
        <Link href="/" className="block">
          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Sector Map
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            VC Intelligence
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        <div className="mb-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors hover:bg-[#1a1a1a]"
            style={{ color: pathname === '/' ? 'var(--accent)' : 'var(--text-muted)' }}
          >
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Home
          </Link>
        </div>

        <div className="px-3 pb-1">
          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>
            Sectors
          </span>
        </div>

        {navigation.map((item) => (
          <NavItemComponent
            key={item.href}
            item={item}
            depth={0}
            pathname={pathname}
          />
        ))}

        {/* Coming soon items */}
        <div className="pt-4 mt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="px-3 pb-2">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>
              Coming Soon
            </span>
          </div>
          {['Funding Rounds', 'Funds'].map((label) => (
            <div
              key={label}
              className="flex items-center justify-between px-3 py-1.5 rounded-md text-sm"
              style={{ color: 'var(--text-muted)', opacity: 0.5 }}
            >
              <span>{label}</span>
              <span
                className="text-xs px-1.5 py-0.5 rounded"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', fontSize: '0.65rem' }}
              >
                Soon
              </span>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex flex-col fixed top-0 left-0 h-screen z-40"
        style={{
          width: '256px',
          background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
        }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.6)' }}
            onClick={onClose}
          />
          <aside
            className="relative flex flex-col h-full"
            style={{
              width: '256px',
              background: 'var(--surface)',
              borderRight: '1px solid var(--border)',
            }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 rounded"
              style={{ color: 'var(--text-muted)' }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
