import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { contentMap } from '@/lib/content-map';
import { findNavItem, getBreadcrumbs, navigation, NavItem } from '@/lib/navigation';
import MarkdownPage from '@/components/MarkdownPage';
import PlaceholderPage from '@/components/PlaceholderPage';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

function getContentDir() {
  return path.join(process.cwd(), 'src', 'content');
}

function readContentFile(filename: string): string | null {
  const filePath = path.join(getContentDir(), filename);
  if (!fs.existsSync(filePath)) return null;
  return fs.readFileSync(filePath, 'utf8');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const slugStr = slug.join('/');
  const href = `/sector/${slugStr}`;
  const navItem = findNavItem(href);
  return {
    title: navItem?.title ?? 'Sector',
  };
}

export async function generateStaticParams() {
  const allSlugs: { slug: string[] }[] = [];

  function collectSlugs(items: NavItem[]) {
    for (const item of items) {
      const slugParts = item.href.replace('/sector/', '').split('/');
      allSlugs.push({ slug: slugParts });
      if (item.children) collectSlugs(item.children);
    }
  }

  collectSlugs(navigation);
  return allSlugs;
}

export default async function SectorPage({ params }: PageProps) {
  const { slug } = await params;
  const slugStr = slug.join('/');
  const href = `/sector/${slugStr}`;

  const navItem = findNavItem(href);

  // If the route is not in our navigation, 404
  if (!navItem) {
    notFound();
  }

  // Check if there's content for this page
  const contentFile = contentMap[slugStr];

  if (!contentFile || !navItem.hasContent) {
    // Render placeholder
    return (
      <PlaceholderPage
        title={navItem.title}
        href={href}
        breadcrumbs={getBreadcrumbs(href)}
      />
    );
  }

  const content = readContentFile(contentFile);

  if (!content) {
    // File missing — render placeholder
    return (
      <PlaceholderPage
        title={navItem.title}
        href={href}
        breadcrumbs={getBreadcrumbs(href)}
        missing
      />
    );
  }

  return (
    <MarkdownPage
      content={content}
      title={navItem.title}
      breadcrumbs={getBreadcrumbs(href)}
    />
  );
}
