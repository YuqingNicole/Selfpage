import { pageMetadata } from '@/lib/seo';
import { getSiteMapSections } from '@/lib/site-map';
import { SiteMapIndex } from './site-map-index';

export const metadata = pageMetadata('/sitemap', {
  title: 'Site map',
  description: "Find the writing, reading lists, projects and research in Nicole Chen's digital garden.",
});

export default function Page() {
  return <SiteMapIndex sections={getSiteMapSections()} />;
}
