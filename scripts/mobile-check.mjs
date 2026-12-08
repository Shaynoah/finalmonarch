import { chromium } from 'playwright'

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173'
const routes = [
  '/', '/about', '/contact', '/team', '/branches', '/faqs', '/careers', '/blog',
  '/life-insurance', '/general-insurance', '/group-life-insurance', '/group-life',
  '/customs', '/domestic-package', '/motor-vehicle', '/motor-cycle', '/get-a-quote',
  '/forms', '/report-claim', '/service-providers', '/cookie-policy', '/data-privacy'
]

const browser = await chromium.launch({ headless: true })
let failed = false

for (const width of [360, 390, 768]) {
  const page = await browser.newPage({ viewport: { width, height: 800 } })
  const overflowRoutes = []

  for (const route of routes) {
    await page.goto(baseUrl + route, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {})
    await page.waitForTimeout(250)

    const layout = await page.evaluate(() => {
      const root = document.documentElement
      const overflowing = [...document.querySelectorAll('body *')]
        .filter((element) => {
          const rect = element.getBoundingRect?.() || element.getBoundingClientRect()
          return rect.right > root.clientWidth + 2 || rect.left < -2
        })
        .slice(0, 8)
        .map((element) => `${element.tagName.toLower}.${element.className}`)

      return {
        scrollWidth: root.scrollWidth,
        clientWidth: root.clientWidth,
        overflowing
      }
    })

    if (layout.scrollWidth > layout.clientWidth + 2) {
      overflowRoutes.push(`${route} (${layout.scrollWidth}>${layout.clientWidth}: ${layout.overflowing.join(', ')})`)
    }
  }

  if (overflowRoutes.length) {
    failed = true
    console.log(`${width}px overflow:`)
    overflowRoutes.forEach((item) => console.log(`  - ${item}`))
  } else {
    console.log(`${width}px: no horizontal page overflow`)
  }

  await page.close()
}

await browser.close()
if (failed) process.exit(1)
