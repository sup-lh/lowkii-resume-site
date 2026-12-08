import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

test.describe('Claude Editorial Discrete Deck + Scrollable Monograph Detail QA', () => {
  test('verifies discrete wheel snap, Porcelain Note 04 palette, real wheel scrolling inside detail view, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll-v2')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    // 1. Desktop 1440x900 (tests XL sticky reading margin rail too!)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1450)

    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(0)
    await page.screenshot({ path: resolve(outDir, '01-opening.png') })

    // 2. Real Mouse Wheel #1 -> MUST land decisively on Beat 1 (zero mid-state!)
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(1)
    await page.screenshot({ path: resolve(outDir, '02-wheel-snap-note-01.png') })

    // 3. Real Mouse Wheel #2 -> MUST land decisively on Beat 2 (Midnight Charcoal)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)

    // 4. Jump to Beat 4 -> Brand-New French Porcelain Blue-Mist NOTE.04!
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(4))
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(4)
    await page.screenshot({ path: resolve(outDir, '03-note-04-porcelain.png') })

    // 5. Jump to Beat 7 -> Staggered Wave-Rise 6-Column Gallery Wall (varied archival hues!)
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(7))
    await page.waitForTimeout(1050)
    await page.screenshot({ path: resolve(outDir, '04-gallery-wall-v2.png') })

    // 6. Open NOTE.04 Detail View & PROVE REAL MOUSE WHEEL SCROLLING WORKS!
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('smart-nib-matrix'))
    await page.waitForTimeout(580)
    await page.screenshot({ path: resolve(outDir, '05-detail-note-04-masthead.png') })

    // Fire REAL wheel events inside detail view and assert scrollTop genuinely increases!
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 720)
    await page.waitForTimeout(420)

    const detailScrollTop = await page.evaluate(() => {
      const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
      return scroller ? scroller.scrollTop : -1
    })
    expect(detailScrollTop).toBeGreaterThan(250)
    await page.screenshot({ path: resolve(outDir, '06-detail-note-04-scrolled-band2.png') })

    // Scroll to bottom to verify Visual Next-Chapter Banner
    await page.evaluate(() => {
      const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
      if (scroller) scroller.scrollTop = scroller.scrollHeight
    })
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, '07-detail-note-04-bottom-banner.png') })

    // Verify zero SVGs in Band 2 & all 4 Porcelain WebP illustrations loaded cleanly
    const detailAudit = await page.evaluate(() => {
      const band2 = document.querySelector('[data-band="editorial-records"]')
      const svgs = band2 ? band2.querySelectorAll('svg').length : -1
      const imgs = band2 ? [...band2.querySelectorAll('img')] : []
      return {
        svgCount: svgs,
        imgCount: imgs.length,
        broken: imgs
          .filter((i) => !i.complete || i.naturalWidth < 400)
          .map((i) => i.getAttribute('src')),
      }
    })
    expect(detailAudit.svgCount).toBe(0)
    expect(detailAudit.imgCount).toBe(4)
    expect(detailAudit.broken).toEqual([])

    // Close via ESC -> back on Beat 7 cleanly
    await page.keyboard.press('Escape')
    await page.waitForTimeout(450)
    expect(new URL(page.url()).pathname).toBe('/')

    // 6.5 Large External Monitor 2200x1240 Visual Scale Audit
    await page.setViewportSize({ width: 2200, height: 1240 })
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(1))
    await page.waitForTimeout(820)
    await page.screenshot({ path: resolve(outDir, '08-bigscreen-2200-note-01.png') })

    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(7))
    await page.waitForTimeout(1050)
    await page.screenshot({ path: resolve(outDir, '09-bigscreen-2200-gallery.png') })

    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('fde-engine'))
    await page.waitForTimeout(550)
    await page.screenshot({ path: resolve(outDir, '10-bigscreen-2200-detail.png') })

    await page.keyboard.press('Escape')
    await page.waitForTimeout(350)

    // 7. Mobile 390x844 Zero Overflow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflow).toBeLessThanOrEqual(1)

    expect(consoleErrors).toEqual([])
  })
})
