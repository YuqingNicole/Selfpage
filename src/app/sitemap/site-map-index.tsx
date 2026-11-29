'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import type { getSiteMapSections } from '@/lib/site-map';

type Sections = ReturnType<typeof getSiteMapSections>;

export function SiteMapIndex({ sections }: { sections: Sections }) {
  const { lang } = useLanguage();
  const zh = lang === 'zh';

  function links(items: Sections[number]['links']) {
    return (
      <ul className="grid gap-y-2 text-sm">
        {items.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="break-words underline decoration-border underline-offset-4 hover:decoration-current">
              {label[lang]}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <header className="mb-8 border-b border-border pb-6">
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">{zh ? '站点地图' : 'Site map'}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {zh ? '从这里找站内的文章、章节、项目和研究工具。' : 'Find articles, book chapters, projects and research tools in the garden.'}
        </p>
      </header>
      <nav aria-label={zh ? '站点地图' : 'Site map'} className="grid items-start gap-4 sm:grid-cols-2">
        {sections.map(({ id, label, links: main, more }) => (
          <section key={id} aria-labelledby={`map-${id}`} className="min-w-0 rounded-xl border border-border p-5">
            <h2 id={`map-${id}`} className="mb-4 text-base font-semibold">{label[lang]}</h2>
            {links(main)}
            {more?.filter(group => group.links.length > 0).map(group => (
              <details key={group.label.en} className="mt-4 border-t border-border pt-3">
                <summary className="cursor-pointer text-sm text-muted-foreground">
                  {group.label[lang]} <span className="tabular-nums">({group.links.length})</span>
                </summary>
                <div className="mt-3 pl-4">{links(group.links)}</div>
              </details>
            ))}
          </section>
        ))}
      </nav>
      <a href="/sitemap.xml" className="mt-8 inline-block text-xs text-muted-foreground underline underline-offset-4">XML Sitemap</a>
    </div>
  );
}
