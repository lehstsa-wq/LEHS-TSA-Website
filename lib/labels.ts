/** Badge class for each event category (Home and Events pages). */
export const EVENT_CATEGORY_BADGE: Record<string, string> = {
  Competition: 'badge-gold',
  Meeting:     'badge-blue',
  Workshop:    'badge-purple',
  Social:      'badge-green',
  Fundraiser:  'badge-purple',
};

/** "10" → "10th Grade"; Faculty/Alumni and unknown values pass through; empty → fallback. */
export const gradeLabel = (grade?: string, fallback = '') => {
  if (!grade) return fallback;
  if (grade === 'Faculty' || grade === 'Alumni') return grade;
  const n = parseInt(grade, 10);
  if (isNaN(n)) return grade;
  const suffix = n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th';
  return `${n}${suffix} Grade`;
};
