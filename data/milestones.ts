/** Chapter milestones, shown as the About page timeline. */
export interface Milestone {
  year: string;
  title: string;
  body: string;
  accent: string;
}

/** The chapter was chartered in the 2022-2023 school year. */
export const FOUNDING_SEASON_START = 2022;

/** Completed competition seasons: 2022-23, 2023-24, 2024-25, 2025-26. */
export const CHAPTER_YEARS = 4;

/** Headline chapter numbers, shared by the Home and About pages. */
export const CHAPTER_STATS = [
  { value: 50, suffix: '+', label: 'Members',             accent: 'var(--accent)' },
  { value: 20, suffix: '+', label: 'State qualifiers',    accent: 'var(--cta)' },
  { value: 14, suffix: '+', label: 'National qualifiers', accent: 'var(--accent)' },
  { value: CHAPTER_YEARS, suffix: '', label: 'Years running', accent: 'var(--cta)' },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2022',
    title: 'We got started',
    body: 'Ten students started the TSA chapter at Little Elm High School.',
    accent: '#1B5E8C',
  },
  {
    year: '2023-2024',
    title: 'Our first trip to nationals',
    body: 'For the first time, one of our members qualified for the national TSA conference.',
    accent: '#B8171D',
  },
  {
    year: '2024-2025',
    title: 'Eight to state, then nationals',
    body: 'Eight members made it to the Texas state conference and went on to compete at nationals.',
    accent: '#1B5E8C',
  },
  {
    year: '2025-2026',
    title: 'More than 50 members',
    body: 'We grew past 50 members and became the biggest STEM club at Little Elm High School.',
    accent: '#56643F',
  },
];
