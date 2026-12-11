import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

async function captureViewportAudit(
  page: import('@playwright/test').Page,
  label: string,
  width: number,
  height: number,
) {
  const outDir = resolve(process.cwd(), `qa/runs/responsive/${label}`)
  mkdirSync(outDir, { recursive: true })

  await page.setViewportSize({ width, height })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(900)

  const checkOverflow = async (tag: string) => {
    const ov = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      diff: document.documentElement.scrollWidth - window.innerWidth,
    }))
    if (ov.diff > 1) {
      console.log(`[OVERFLOW][${label}][${tag}]`, ov)
    }
    return ov.diff
  }

  const scrollToEl = async (selector: string, offsetRatio = 0) => {
    await page.evaluate(
      ({ sel, ratio }) => {
        const el = document.querySelector<HTMLElement>(sel)
        if (!el) return
        const top = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * ratio
        window.scrollTo({ top, behavior: 'instant' })
      },
      { sel: selector, ratio: offsetRatio },
    )
    await page.waitForTimeout(650)
  }

  // 1. Hero
  await checkOverflow('hero')
  await page.screenshot({ path: resolve(outDir, '01-hero.png') })

  // 2. Act 2 Monoliths (Pillars risen inside sticky zone)
  await scrollToEl('#monoliths', 0.50)
  await page.waitForTimeout(400)
  await checkOverflow('monoliths')
  await page.screenshot({ path: resolve(outDir, '02-monoliths-pillars.png') })

  // 3. Act 3 Demo Reel
  await scrollToEl('#reel', 0.0)
  await checkOverflow('reel')
  await page.screenshot({ path: resolve(outDir, '03-reel.png') })

  // 4. Act 4 Architecture Strata
  await scrollToEl('#architecture', 0.25)
  await checkOverflow('architecture')
  await page.screenshot({ path: resolve(outDir, '04-architecture.png') })

  // 5. Act 5A Capability Wheel
  await page.evaluate(() => {
    const work = document.getElementById('work')
    if (!work) return
    window.scrollTo({ top: Math.max(0, work.offsetTop - window.innerHeight * 1.4), behavior: 'instant' })
  })
  await page.waitForTimeout(650)
  await checkOverflow('wheel')
  await page.screenshot({ path: resolve(outDir, '05-wheel.png') })

  // 6. Act 5B Archives Catalog
  await scrollToEl('#work', 0.04)
  await checkOverflow('work')
  await page.screenshot({ path: resolve(outDir, '06-work.png') })

  // 7. Act 6 Finale
  await scrollToEl('#contact', 0.0)
  await checkOverflow('contact')
  await page.screenshot({ path: resolve(outDir, '07-finale.png') })

  // 8. Detail Monograph Cover + Scrolled
  await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('builder-craft'))
  await page.waitForTimeout(700)
  await page.screenshot({ path: resolve(outDir, '08-detail-cover.png') })
  await page.locator('[data-detail-scroller="true"]').evaluate((el) => {
    el.scrollTop = 950
  })
  await page.waitForTimeout(350)
  await page.screenshot({ path: resolve(outDir, '09-detail-body.png') })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(450)
}

test('audit responsive phone (390x844) & tablet (768x1024)', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await captureViewportAudit(page, 'phone-390', 390, 844)
  await captureViewportAudit(page, 'tablet-768', 768, 1024)

  expect(errors).toEqual([])
})
