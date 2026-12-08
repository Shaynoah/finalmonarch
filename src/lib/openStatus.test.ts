import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getOpenStatus, type OfficeHours } from './openStatus.ts'

const hours: OfficeHours = {
  1: [7 * 60, 18 * 60],
  2: [7 * 60, 18 * 60],
  3: [7 * 60, 18 * 60],
  4: [7 * 60, 18 * 60],
  5: [7 * 60, 18 * 60],
  6: [9 * 60, 13 * 60],
}

/** Build a Date for a Kenya wall-clock time (UTC+3). */
const kenya = (year: number, month: number, day: number, hour: number, minute: number) =>
  new Date(Date.UTC(year, month - 1, day, hour - 3, minute))

test('Wednesday 10:00 is open until 6pm', () => {
  const status = getOpenStatus(hours, kenya(2026, 11, 4, 10, 0))
  assert.equal(status.open, true)
  assert.equal(status.label, 'Open now · closes 6pm')
})

test('exactly 18:00 is closed', () => {
  const status = getOpenStatus(hours, kenya(2026, 11, 4, 18, 0))
  assert.equal(status.open, false)
  assert.equal(status.label, 'Closed · opens tomorrow 7am')
})

test('Saturday 13:30 is closed until Monday', () => {
  const status = getOpenStatus(hours, kenya(2026, 11, 7, 13, 30))
  assert.equal(status.open, false)
  assert.equal(status.label, 'Closed · opens Mon 7am')
})

test('Sunday is closed until tomorrow', () => {
  const status = getOpenStatus(hours, kenya(2026, 11, 8, 12, 0))
  assert.equal(status.open, false)
  assert.equal(status.label, 'Closed · opens tomorrow 7am')
})

test('Friday 06:30 opens later today', () => {
  const status = getOpenStatus(hours, kenya(2026, 11, 6, 6, 30))
  assert.equal(status.open, false)
  assert.equal(status.label, 'Closed · opens today 7am')
})
