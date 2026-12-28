import { getCollection, getEntry } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import { SHOW_DRAFTS } from './config';

/** Essays in index order. Drafts (status: draft) are included outside production only. */
export async function getEssays() {
  const all = await getCollection('essays', ({ data }) => SHOW_DRAFTS || data.status === 'final');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** "Field Report No. 002" */
export const essayLabel = (entry: CollectionEntry<'essays'>) => `${entry.data.kind} No. ${entry.data.number}`;

/** The home page's own lines, from content/pages/home.md. */
export async function getHome() {
  const entry = await getEntry('pages', 'home');
  if (!entry) throw new Error('content/pages/home.md is missing');
  const { lede, intro, run_by, byline, motto, institute_name } = entry.data;
  if (!lede || !intro || !run_by || !byline || !motto || !institute_name) {
    throw new Error('content/pages/home.md needs lede, intro, run_by, byline, motto and institute_name');
  }
  return { lede, intro, runBy: run_by, byline, motto, instituteName: institute_name };
}

/** Typographic quotes and apostrophes for text typed with straight ones. */
export const typo = (text: string | undefined) =>
  (text ?? '')
    .replace(/(^|[\s(\[])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s(\[])'/g, '$1‘')
    .replace(/'/g, '’');

/**
 * Decides how a form URL is shown, by its host.
 *   tally.so                  → 'embed': the form sits in the page, in an iframe.
 *   docs.google.com/forms     → 'link', tidied: no `usp` parameter, and a plain /viewform path.
 *   anything else             → 'link', untouched.
 * An empty or unusable value (not an http or https URL) gives null: the page shows its notice instead.
 */
export function resolveForm(raw: string): { kind: 'embed' | 'link'; url: string; google: boolean } | null {
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;

  const host = url.hostname.toLowerCase();
  if (host === 'tally.so' || host.endsWith('.tally.so')) return { kind: 'embed', url: url.href, google: false };

  if (host === 'docs.google.com' && url.pathname.startsWith('/forms')) {
    url.searchParams.delete('usp');
    url.hash = '';
    // .../viewform, however the link was copied (/viewform, /viewform/, /edit).
    url.pathname = url.pathname.replace(/\/(viewform|edit)?\/?$/, '') + '/viewform';
    return { kind: 'link', url: url.href, google: true };
  }

  // forms.gle is Google's short link for a form: left as it is, but it is still a Google Form.
  return { kind: 'link', url: url.href, google: host === 'forms.gle' };
}

/** The projects people can see: only the live ones, in order. A project with status: coming stays hidden. */
export async function getProjects() {
  const live = await getCollection('projects', ({ data }) => data.status === 'live');
  return live.sort((a, b) => a.data.order - b.data.order);
}
