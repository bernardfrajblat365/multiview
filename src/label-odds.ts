import { formatOdd, type Moneyline, type TotalOdds } from './match-info.ts'

/**
 * Odds shown under the match label. Prefer 1X2; when a side locks below {@link MONEYLINE_FLOOR}, fall back to the
 * most balanced over/under line of the same game (already parsed for the Odds drawer).
 */
export type LabelOdds = ({ kind: '1x2' } & Moneyline) | ({ kind: 'total' } & TotalOdds)

/**
 * 1X2 odds of one panel's game, for the label under each team name. Odds swing on a goal, so they wait for the
 * same delay as the score (⏱): an odd that moved would spoil a goal the video hasn't shown yet.
 */
type TimedOdds = { at: number; odds: LabelOdds | null }
export type OddsTimeline = { entries: TimedOdds[] }

const MAX_ENTRIES = 8
/** Live games: the API caches the odds for 30 s. */
export const LABEL_ODDS_POLL_MS = 30_000
/** Game without open odds (not covered, or the result is already decided): ask again much later. */
export const LABEL_ODDS_IDLE_MS = 120_000
export const LABEL_ODDS_STORAGE_KEY = 'quadra:label-odds'
/** Below this, a 1X2 side is treated as locked and the label switches to over/under. */
export const MONEYLINE_FLOOR = 1.01

export function createOddsTimeline(): OddsTimeline {
  return { entries: [] }
}

function sameOddValue(a: Moneyline['home'] | null, b: Moneyline['home'] | null) {
  return !a || !b ? a === b : a.rate === b.rate && a.trend === b.trend
}

function sameOdds(a: LabelOdds | null, b: LabelOdds | null) {
  if (!a || !b) return a === b
  if (a.kind !== b.kind) return false
  if (a.kind === 'total' && b.kind === 'total') {
    // Trends are hidden on the label for totals: only rate/line changes matter.
    return a.line === b.line && a.under.rate === b.under.rate && a.over.rate === b.over.rate
  }
  if (a.kind === '1x2' && b.kind === '1x2') {
    return sameOddValue(a.home, b.home) && sameOddValue(a.draw, b.draw) && sameOddValue(a.away, b.away)
  }
  return false
}

/** True when any 1X2 side is already decided in practice (odd below the floor). */
export function moneylineTooLow(moneyline: Moneyline) {
  return moneyline.home.rate < MONEYLINE_FLOOR
    || moneyline.away.rate < MONEYLINE_FLOOR
    || (moneyline.draw !== null && moneyline.draw.rate < MONEYLINE_FLOOR)
}

/**
 * What the label should show: 1X2 while every side is still open; the balanced total when the moneyline locks
 * (or is missing) and a total line exists; otherwise the locked 1X2 as a last resort.
 */
export function pickLabelOdds(moneyline: Moneyline | null, total: TotalOdds | null): LabelOdds | null {
  if (moneyline && !moneylineTooLow(moneyline)) return { kind: '1x2', ...moneyline }
  if (total) return { kind: 'total', ...total }
  return moneyline ? { kind: '1x2', ...moneyline } : null
}

/** Records odds read at `now` (null: the game has no open odds any more). Like the score, the first reading shows at once. */
export function pushOdds(timeline: OddsTimeline, now: number, odds: LabelOdds | null) {
  const last = timeline.entries.at(-1)
  if (last ? sameOdds(last.odds, odds) : odds === null) return false
  timeline.entries.push({ at: last ? now : Number.NEGATIVE_INFINITY, odds })
  if (timeline.entries.length > MAX_ENTRIES) timeline.entries.splice(0, timeline.entries.length - MAX_ENTRIES)
  return true
}

/** The newest odds whose delay has elapsed. */
export function visibleOdds(timeline: OddsTimeline, now: number, delayMs: number): LabelOdds | null {
  for (let index = timeline.entries.length - 1; index >= 0; index -= 1) {
    const entry = timeline.entries[index]
    if (entry.at + delayMs <= now) return entry.odds
  }
  return null
}

/** When the visible odds will next change, or null when nothing is pending. */
export function nextOddsChangeAt(timeline: OddsTimeline, now: number, delayMs: number): number | null {
  let next: number | null = null
  for (const entry of timeline.entries) {
    const due = entry.at + delayMs
    if (due > now && (next === null || due < next)) next = due
  }
  return next
}

/** Odds in the label's team order: the label follows the title, which may list the teams the other way round than the feed. Total lines do not swap. */
export function orientOdds(odds: LabelOdds, reversed: boolean): LabelOdds {
  if (odds.kind === 'total' || !reversed) return odds
  return { kind: '1x2', home: odds.away, draw: odds.draw, away: odds.home }
}

/** Text under each name and under the score ("3,76", "X 1,73"); total keeps the same one-line layout with a tiny u/o mark. */
export function labelOddsText(odds: LabelOdds) {
  if (odds.kind === 'total') {
    return { home: `u ${formatOdd(odds.under.rate)}`, draw: odds.line, away: `o ${formatOdd(odds.over.rate)}` }
  }
  return { home: formatOdd(odds.home.rate), draw: odds.draw ? `X ${formatOdd(odds.draw.rate)}` : '', away: formatOdd(odds.away.rate) }
}

/** "1 3,76 · X 1,73 · 2 4,77", for the label's aria-label; total says Menos / Mais. */
export function oddsSpoken(odds: LabelOdds) {
  if (odds.kind === 'total') {
    return [`Menos ${formatOdd(odds.under.rate)}`, `total ${odds.line}`, `Mais ${formatOdd(odds.over.rate)}`].join(' · ')
  }
  return [`1 ${formatOdd(odds.home.rate)}`, odds.draw ? `X ${formatOdd(odds.draw.rate)}` : '', `2 ${formatOdd(odds.away.rate)}`].filter(Boolean).join(' · ')
}

/** Trend arrows for 1X2 only; the total fallback stays a plain one-line (no ▲/▼). */
export function labelOddsTrends(odds: LabelOdds) {
  if (odds.kind === 'total') return { home: null, draw: null, away: null }
  return { home: odds.home.trend, draw: odds.draw?.trend ?? null, away: odds.away.trend }
}

/** Saved choice of the ⋯ menu; on unless turned off. */
export function loadLabelOddsSetting(storage: Pick<Storage, 'getItem'> | null): boolean {
  try {
    return storage?.getItem(LABEL_ODDS_STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

export function saveLabelOddsSetting(storage: Pick<Storage, 'setItem'> | null, on: boolean) {
  try {
    storage?.setItem(LABEL_ODDS_STORAGE_KEY, on ? 'on' : 'off')
  } catch {
    // Private mode or storage blocked: the choice lasts for this session only.
  }
}
