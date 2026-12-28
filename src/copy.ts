/**
 * Every word of interface text lives here.
 * Lines marked // DRAFT were written as placeholders in the client's register
 * and are waiting for her to approve, rewrite or bin them.
 * Lines without the mark came from the brief and should stay verbatim.
 */

import { MASTHEAD_LOWERCASE } from './config';

export const site = {
  /** Plain name, for titles and metadata. */
  name: 'well adjusted, bb.',
  mastheadLead: MASTHEAD_LOWERCASE ? 'well adjusted,' : 'Well adjusted,',
  mastheadMark: 'bb.',
  tagline: 'Think Fairuz meets Freud.',
  /** The second sentence carries the lime marker, on the home page and in the share image. */
  taglineMarked: 'Somebody has to translate.',
  // The rest of the home's opening lines come from content/pages/home.md.
  /** The default description for search engines and link previews: the home lede. */
  description: 'Essays, letters, dinners with strangers and other experiments in being a person.',
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/essays', label: 'Essays' },
  { href: '/say-hello', label: 'Say hello' },
];

export const bb = {
  caption: 'fig. 1 — bb., intern.',
  alt: 'bb., a drop-shaped figure whose eyes are two letters b. It lives here.', // DRAFT
};

export const home = {
  title: 'well adjusted, bb. — The Institute Journal',
  notice: ['Notice no. 0001', 'Issued: today, probably', 'Valid until further notice'],
  issue: 'The Institute Journal · Issue 00',
  filedLabel: 'Filed',
  /** The institute's name goes above these rows and the motto below; both from home.md. */
  filed: [
    { field: 'Dept.', value: 'of Adjustment' },
    { field: 'Staff', value: '1' },
    { field: 'Funding', value: 'none' },
    { field: 'Peer review', value: 'the neighbour' },
  ],
  stamp: 'Received',
  projectsLabel: 'Projects',
  projectsLede: 'Things the Institute runs, or intends to.', // DRAFT
  projectsAll: 'All projects',
  essaysLabel: 'Essays',
  essaysLede: 'Latest essays.',
  essaysAll: 'All essays',
  closing: 'This notice was not approved. It was, however, printed.',
  notes: [
    'She was not asked. She reviews regardless.', // DRAFT
    'Intention is recorded as progress.', // DRAFT
  ],
};

export const enrolment = {
  field: 'Field 01 — Enrolment',
  heading: 'Get new essays by email',
  lede: 'New essays, straight to your inbox.',
  placeholder: 'your@address, bb.',
  inputLabel: 'Your email address',
  consent: 'I understand this is a newsletter, not a diagnosis.',
  button: 'Enrol me',
  micro: 'Opens Substack with your address filled in. Nothing is kept here.', // DRAFT
  /** The label of the enrolment block that closes every essay. */
  afterEssay: 'Field 01 — Enrolment · The next one arrives by email',
  unset: 'Notice: the enrolment desk is not connected yet (SUBSTACK_URL).',
};

/** /about. Title, deck, text and image come from content/pages/about.md. */
export const about = {
  /** Printed in mono at the foot of the page. */
  closing: 'Research ongoing. Conclusions provisional.',
  /** The image beside the text is a meme, and its words are the point of it. */
  portraitAlt: 'A meme. A child stands in front of a field on fire, with the words: I joke a lot. I don\u2019t play tho.',
};

export const projects = {
  title: 'Projects',
  formRef: 'Register WA-3/P',
  heading: 'Projects',
  /** The intro of /projects, also its description for search engines. */
  lede: 'Experiments in new ways to connect: writing to, eating with, and thinking alongside other people. Some are live. Some are coming.',
  live: 'Live',
  back: 'All projects',
};

export const letterOffice = {
  /** The sign-up panel. */
  signup: 'Sign up',
  button: 'Open the form',
  newTab: 'opens in a new tab',
  microGoogle: 'Opens a Google Form.',
  microOther: 'Opens the form in a new tab.', // DRAFT — used when the form is not a Google Form
  /** Name of the embedded form for screen readers, when the form is a Tally form. */
  formTitle: 'The Letter Office sign-up form',
  addressLabel: 'About your address',
  addressNote:
    'It\u2019s used only to send you letters. It\u2019s stored by Google Forms, not on this site, and it\u2019s never sold or shared. Email me and I\u2019ll delete it.',
  /** /projects/the-letter-office/thanks, where the payment page sends people back. */
  thanksTitle: 'Received.',
  thanksLine: 'You\u2019re on the list. The first letter goes out with the next batch.',
  thanksButton: 'Back to the site',
  unset: 'Notice: the office has no form yet (LETTER_OFFICE_FORM_URL).',
};

export const read = {
  title: 'Read something',
  description: 'Bulletins, field reports and case studies from the Institute.', // DRAFT
  formRef: 'Index WA-7',
  heading: 'Read something', // DRAFT
  lede: 'Bulletins, field reports and case studies. Published here, in full.', // DRAFT
  empty: 'Nothing has been filed yet. The selection committee (staff: 1) is deliberating.', // DRAFT
  filedUnder: 'Filed under',
  readingTime: 'Reading time',
  readHere: 'Read it here',
  draftLabel: 'Not final — hidden in production',
};

export const essay = {
  formPrefix: 'Form',
  stamp: 'Approved by no one',
  back: 'Back to the index',
  notesHeading: 'Notes',
};

export const hello = {
  title: 'Say hello',
  description: 'How to reach the Institute. It reads everything.', // DRAFT
  formRef: 'Form WA-9/H',
  line: 'Write to the Institute. It reads everything, and answers most of it.', // DRAFT
  /** Shown only when CONTACT_EMAIL is set. Without it the page shows no address and no notice. */
  emailLabel: 'Direct line',
  emailMicro: 'Goes to a person. The only one.', // DRAFT
  hours: 'Reply times: variable. Complaints: welcome, filed.', // DRAFT
};

export const notFound = {
  title: 'Form not found',
  line: 'This page was requested. It was not located.', // DRAFT
  micro: 'Ref. 404 · Possibly misfiled · Possibly never existed', // DRAFT
  back: 'Return to the front desk', // DRAFT
};

export const footer = {
  /** Printed after the institute's name (from home.md, in lowercase). */
  suffix: 'an institute of one',
  substack: 'Substack',
  instagram: 'Instagram',
  /** One per page, picked by page path. All six are drafts. */
  rotating: [
    'Not approved. Printed anyway.', // DRAFT
    'Peer review pending since 2019.', // DRAFT
    'Funding: none. Morale: variable.', // DRAFT
    'The neighbour has been informed.', // DRAFT
    'Visiting hours: none.', // DRAFT
    'Staff: 1. Opinions: several.', // DRAFT
  ],
};

export const a11y = {
  skip: 'Skip to the content',
  navLabel: 'Sections',
  notesLabel: 'Notes',
  noteRef: 'Note',
};
