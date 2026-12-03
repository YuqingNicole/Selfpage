import type { SubstackNote } from '@/hooks/useSubstackContent';

// Negative IDs keep site-authored notes separate from Substack's numeric IDs.
export const localNotes: SubstackNote[] = [
  {
    id: -1,
    body_text: '我发现，有了 reference，AI 的效果非常好。',
    body_html: null,
    note_date: '2026-12-03T00:00:00+08:00',
    reaction_count: 0,
    restacks: 0,
    comment_count: 0,
    canonical_url: null,
    synced_at: '2026-12-03T00:00:00+08:00',
  },
];
