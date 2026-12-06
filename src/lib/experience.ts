/** The year Nasution Boy started working, as stated by the owner. */
export const CAREER_START_YEAR = 2017;

/** Whole years of experience, counted by calendar year so it stays current without edits. */
export function yearsOfExperience(now: Date = new Date()): number {
  return Math.max(0, now.getFullYear() - CAREER_START_YEAR);
}
