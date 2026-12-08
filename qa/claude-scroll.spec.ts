import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

test.describe('Claude Editorial Pure-2D Motion Scroll Exhibition QA', () => {
  test('verifies scrubbed paper-curtain beats, wave-rise gallery, detail view, mobile, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    // 1. Desktop 1360x900 Scrubbed Cinema Stage
    await page.setViewportSize({ width: 1360, height: 900 })
    await page.goto('/?qa=1', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1450) // Let opening fountain-pen signature finish drawing!

    await page.screenshot({ path: resolve(outDir, '01-opening.png') })

    const beats: Array<{ beat: number; file: string }> = [
      { beat: 1.0, file: '02-curtain-01-light.png' },
      { beat: 1.62, file: '03-mid-wipe-dark.png' },
      { beat: 2.0, file: '04-curtain-02-dark.png' },
      { beat: 4.0, file: '05-curtain-04-cobalt.png' },
      { beat: 6.66, file: '06-mid-wave-rise.png' },
      { beat: 7.0, file: '07-gallery-wall.png' },
    ]

    for (const step of beats) {
      await page.evaluate((b) => window.__EDITORIAL_DEBUG__?.jumpToBeat(b), step.beat)
      await page.waitForTimeout(260)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)
      await page.screenshot({ path: resolve(outDir, step.file) })
    }

    // Verify all visible hero/gallery images loaded cleanly
    const homeImgAudit = await page.evaluate(() => {
      const imgs = [...document.querySelectorAll('img')]
      return imgs
        .filter((i) => i.offsetParent !== null && (!i.complete || i.naturalWidth < 200))
        .map((i) => i.getAttribute('src'))
    })
    expect(homeImgAudit).toEqual([])

    // 2. Click into NOTE.02 Dark Detail View and verify Band 1 + Band 2 (zero SVGs in Band 2!)
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('enterprise-private-ai'))
    await page.waitForTimeout(550)
    await page.screenshot({ path: resolve(outDir, '08-detail-note-02-top.png') })

    await page.evaluate(() => {
      const scroller = document.querySelector('div.fixed.inset-0.z-40') as HTMLElement | null
      if (scroller) scroller.scrollTop = 760
    })
    await page.waitForTimeout(350)
    await page.screenshot({ path: resolve(outDir, '09-detail-note-02-band2.png') })

    const detailAudit = await page.evaluate(() => {
      const band2 = document.querySelector('[data-band="editorial-records"]')
      const svgs = band2 ? band2.querySelectorAll('svg').length : -1
      const imgs = band2 ? [...band2.querySelectorAll('img')] : []
      return {
        svgCount: svgs,
        imgCount: imgs.length,
        broken: imgs.filter((i) => !i.complete || i.naturalWidth < 400).map((i) => i.getAttribute('src')),
      }
    })
    expect(detailAudit.svgCount).toBe(0)
    expect(detailAudit.imgCount).toBe(4)
    expect(detailAudit.broken).toEqual([])

    // Close via ESC key
    await page.keyboard.press('Escape')
    await page.waitForTimeout(450)
    expect(new URL(page.url()).pathname).toBe('/')

    // 3. Mobile 390x844 Clean Vertical Editorial Flow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/?qa=1', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1450)
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, '10-mobile-opening.png') })

    await page.evaluate(() => window.scrollTo(0, 820))
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, '11-mobile-chapter-01.png') })

    expect(consoleErrors).toEqual([])
  })
})
