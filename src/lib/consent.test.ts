import assert from 'node:assert/strict'
import { test } from 'node:test'
import { POLICY_VERSION } from '../data/cookies.ts'
import {
  acceptAllChoices,
  bannerNeeded,
  blankChoices,
  CONSENT_COOKIE,
  CONSENT_MAX_AGE,
  consentCookieAttributes,
  parseConsent,
  readConsentValue,
  serializeConsent,
  type StoredConsent,
} from './consent.ts'
import { marketingScriptSrc, measurementScriptSrc } from './thirdParty.ts'

const record = (choices: ReturnType<typeof blankChoices>, version = POLICY_VERSION): StoredConsent => ({
  ...choices,
  v: version,
  date: '2026-11-16T09:00:00.000Z',
})

test('consent cookie round-trips', () => {
  const stored = record(acceptAllChoices())
  const jar = `${CONSENT_COOKIE}=${serializeConsent(stored)}; other=1`
  const parsed = parseConsent(readConsentValue(jar))
  assert.deepEqual(parsed, stored)
})

test('reject-all choices stay false', () => {
  const parsed = parseConsent(serializeConsent(record(blankChoices())))
  assert.equal(parsed?.analytics, false)
  assert.equal(parsed?.marketing, false)
  assert.equal(parsed?.embeds, false)
  assert.equal(parsed?.preferences, false)
})

test('a policy version change asks again', () => {
  const current = `${CONSENT_COOKIE}=${serializeConsent(record(acceptAllChoices()))}`
  const outdated = `${CONSENT_COOKIE}=${serializeConsent(record(acceptAllChoices(), POLICY_VERSION - 1))}`
  assert.equal(bannerNeeded(current), false)
  assert.equal(bannerNeeded(outdated), true)
  assert.equal(bannerNeeded(''), true)
})

test('production cookie uses the live domain and Secure', () => {
  const attrs = consentCookieAttributes('www.monarchinsurance.co.ke')
  assert.match(attrs, /Domain=\.monarchinsurance\.co\.ke/)
  assert.match(attrs, /Secure/)
  assert.match(attrs, /SameSite=Lax/)
  assert.match(attrs, new RegExp(`Max-Age=${CONSENT_MAX_AGE}`))
  assert.match(attrs, /Path=\//)
})

test('localhost cookie is host-only so the browser will store it', () => {
  const attrs = consentCookieAttributes('localhost')
  assert.doesNotMatch(attrs, /Domain=/)
  assert.doesNotMatch(attrs, /Secure/)
})

test('analytics and marketing scripts stay unloaded without consent or an id', () => {
  assert.equal(measurementScriptSrc('G-TEST', false), null)
  assert.equal(measurementScriptSrc('', true), null)
  assert.equal(marketingScriptSrc('https://example.test/pixel.js', false), null)
  assert.equal(marketingScriptSrc('', true), null)
  assert.equal(
    measurementScriptSrc('G-TEST', true),
    'https://www.googletagmanager.com/gtag/js?id=G-TEST',
  )
})
