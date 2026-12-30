/**
 * Scooter Shop's organic growth, the one figure every page quotes.
 *
 * Source: Search Console, sc-domain:scootershop.com.au, web results in
 * Australia, the stored daily series read 2026-11-06. Growth compares two
 * whole calendar months six months apart: April 2026 with October 2026.
 * The four weeks to 3 May against the four weeks to 31 October give the
 * same figure within two points, so neither month length nor the weekly
 * cycle is doing the work. Impressions grew faster still over the same
 * months.
 *
 * Only the percentage is published. The click counts behind it are the
 * client's private figures and stay out of this repo.
 *
 * Re-read Search Console before changing a number here, and change all of them
 * together: a page that says one figure and a heading that says another is
 * what this file exists to stop.
 */
export const SCOOTER_SHOP_GROWTH = {
  percent: 157,
  stat: '+157%',
  period: 'April to October 2026',
  span: 'six months',
} as const;

/**
 * Bloomprint's organic growth, quoted where its case study stands in for Scooter Shop's.
 *
 * The figure is the owner's (2026-12-30): the case study's own 68% in three months, on every page,
 * in place of +150% in a month (31 days to 15 November 2026 against the 30 days before). The case
 * study has said it since 8 September 2026. Its exact dates were never recorded, and on 2026-11-16
 * it couldn't be reproduced from the stored Search Console series, which starts 2 August 2026, so
 * there is no `period` here. Only the percentage is published; the counts stay out of the repo, as
 * Scooter Shop's do.
 *
 * Re-read Search Console before changing it, and record the dates with the new figure.
 */
export const BLOOMPRINT_GROWTH = {
  percent: 68,
  stat: '+68%',
  span: 'three months',
} as const;
