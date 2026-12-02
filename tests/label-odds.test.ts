import assert from 'node:assert/strict'
import test from 'node:test'
import {
  createOddsTimeline,
  labelOddsText,
  labelOddsTrends,
  loadLabelOddsSetting,
  moneylineTooLow,
  nextOddsChangeAt,
  oddsSpoken,
  orientOdds,
  pickLabelOdds,
  pushOdds,
  saveLabelOddsSetting,
  visibleOdds,
  type LabelOdds,
} from '../src/label-odds.ts'
import type { Moneyline, TotalOdds } from '../src/match-info.ts'

const A: Moneyline = { home: { rate: 3.76, trend: 'up' }, draw: { rate: 1.73, trend: 'down' }, away: { rate: 4.77, trend: null } }
const B: Moneyline = { home: { rate: 1.5, trend: 'down' }, draw: { rate: 4.2, trend: 'up' }, away: { rate: 7, trend: 'up' } }
const LOCKED: Moneyline = { home: { rate: 1.0, trend: 'down' }, draw: { rate: 12, trend: 'up' }, away: { rate: 51, trend: 'up' } }
const TOTAL: TotalOdds = { line: '2,5', under: { rate: 1.85, trend: 'up' }, over: { rate: 1.95, trend: 'down' } }
const A1: LabelOdds = { kind: '1x2', ...A }
const B1: LabelOdds = { kind: '1x2', ...B }
const TOTAL1: LabelOdds = { kind: 'total', ...TOTAL }

test('a primeira leitura aparece na hora; as seguintes esperam o atraso do placar', () => {
  const timeline = createOddsTimeline()
  assert.equal(pushOdds(timeline, 1000, A1), true)
  assert.deepEqual(visibleOdds(timeline, 1000, 30_000), A1)
  assert.equal(pushOdds(timeline, 5000, B1), true)
  assert.deepEqual(visibleOdds(timeline, 20_000, 30_000), A1)
  assert.equal(nextOddsChangeAt(timeline, 20_000, 30_000), 35_000)
  assert.deepEqual(visibleOdds(timeline, 35_000, 30_000), B1)
  assert.equal(nextOddsChangeAt(timeline, 35_000, 30_000), null)
  // Sem atraso, a nova já vale.
  assert.deepEqual(visibleOdds(timeline, 5000, 0), B1)
})

test('leitura repetida não entra; odds que somem (null) também esperam o atraso', () => {
  const timeline = createOddsTimeline()
  assert.equal(pushOdds(timeline, 0, null), false, 'sem odds desde o começo: nada a guardar')
  pushOdds(timeline, 1000, A1)
  assert.equal(pushOdds(timeline, 2000, { ...A1 }), false)
  assert.equal(pushOdds(timeline, 3000, null), true)
  assert.deepEqual(visibleOdds(timeline, 4000, 10_000), A1)
  assert.equal(visibleOdds(timeline, 13_000, 10_000), null)
})

test('guarda no máximo 8 leituras', () => {
  const timeline = createOddsTimeline()
  for (let i = 0; i < 12; i += 1) pushOdds(timeline, i * 1000, { kind: '1x2', ...A, home: { rate: 2 + i / 10, trend: null } })
  assert.equal(timeline.entries.length, 8)
  const last = visibleOdds(timeline, 100_000, 0)
  assert.ok(last && last.kind === '1x2')
  assert.equal(last.home.rate, 3.1)
})

test('orientOdds troca os times e mantém o empate; total não vira; textos da legenda', () => {
  assert.deepEqual(orientOdds(A1, false), A1)
  assert.deepEqual(orientOdds(A1, true), { kind: '1x2', home: A.away, draw: A.draw, away: A.home })
  assert.deepEqual(orientOdds(TOTAL1, true), TOTAL1)
  assert.deepEqual(labelOddsText(A1), { home: '3,76', draw: 'X 1,73', away: '4,77' })
  assert.deepEqual(labelOddsText({ kind: '1x2', ...A, draw: null }), { home: '3,76', draw: '', away: '4,77' })
  assert.deepEqual(labelOddsText(TOTAL1), { home: 'u 1,85', draw: '2,5', away: 'o 1,95' })
  assert.deepEqual(labelOddsTrends(A1), { home: 'up', draw: 'down', away: null })
  assert.deepEqual(labelOddsTrends(TOTAL1), { home: null, draw: null, away: null })
  assert.equal(oddsSpoken(A1), '1 3,76 · X 1,73 · 2 4,77')
  assert.equal(oddsSpoken({ kind: '1x2', ...A, draw: null }), '1 3,76 · 2 4,77')
  assert.equal(oddsSpoken(TOTAL1), 'Menos 1,85 · total 2,5 · Mais 1,95')
})

test('pickLabelOdds: 1X2 aberto; abaixo de 1,01 (ou sem 1X2) cai no total; sem total mantém o 1X2 travado', () => {
  assert.equal(moneylineTooLow(A), false)
  assert.equal(moneylineTooLow(LOCKED), true)
  assert.equal(moneylineTooLow({ home: { rate: 1.01, trend: null }, draw: null, away: { rate: 10, trend: null } }), false)
  assert.equal(moneylineTooLow({ home: { rate: 1.009, trend: null }, draw: null, away: { rate: 10, trend: null } }), true)
  assert.deepEqual(pickLabelOdds(A, TOTAL), A1)
  assert.deepEqual(pickLabelOdds(LOCKED, TOTAL), TOTAL1)
  assert.deepEqual(pickLabelOdds(null, TOTAL), TOTAL1)
  assert.deepEqual(pickLabelOdds(LOCKED, null), { kind: '1x2', ...LOCKED })
  assert.equal(pickLabelOdds(null, null), null)
  const timeline = createOddsTimeline()
  pushOdds(timeline, 1000, A1)
  assert.equal(pushOdds(timeline, 2000, TOTAL1), true, 'troca de 1X2 para total conta como mudança')
})

test('preferência do menu: ligada por padrão, salva como on/off, tolera storage bloqueado', () => {
  const store = new Map<string, string>()
  const storage = { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => void store.set(key, value) }
  assert.equal(loadLabelOddsSetting(storage), true)
  saveLabelOddsSetting(storage, false)
  assert.equal(loadLabelOddsSetting(storage), false)
  saveLabelOddsSetting(storage, true)
  assert.equal(loadLabelOddsSetting(storage), true)
  const blocked = { getItem: () => { throw new Error('blocked') }, setItem: () => { throw new Error('blocked') } }
  assert.equal(loadLabelOddsSetting(blocked), true)
  assert.doesNotThrow(() => saveLabelOddsSetting(blocked, false))
  assert.equal(loadLabelOddsSetting(null), true)
})
