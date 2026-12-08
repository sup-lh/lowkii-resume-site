import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const ALL_CHAPTERS = [
  { slug: 'fde-engine', file: 'detail-01-still-fde', scrollY: 540 },
  { slug: 'enterprise-private-ai', file: 'detail-02-iso-blueprint', scrollY: 620 },
  { slug: 'smart-nib-matrix', file: 'detail-03-swiss-bento', scrollY: 560 },
  { slug: 'rag-multi-agent', file: 'detail-04-twoink-spine', scrollY: 620 },
  { slug: 'independent-craft', file: 'detail-05-craft-archive', scrollY: 600 },
  { slug: 'builder-manifesto', file: 'detail-06-ddb-manifesto', scrollY: 660 },
] as const

test.describe('Claude Editorial Discrete Deck + 6-Order UI-Vault Monograph QA', () => {
  test('verifies discrete wheel snap, 3-plane parallax, all 6 chapter archetypes, real wheel scrolling, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll-v3')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    // 1. Desktop 1440x900 Opening + Discrete Wheel Snap
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1450)

    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(0)
    await page.screenshot({ path: resolve(outDir, '00-opening.png') })

    // Real Mouse Wheel #1 -> Beat 1 (NOTE.01) + Subtle Mouse Move for 3-Plane Parallax
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(1)
    await page.mouse.move(1080, 320)
    await page.waitForTimeout(280)
    await page.screenshot({ path: resolve(outDir, '01-stage-note-01-parallax.png') })

    // Real Mouse Wheel #2 -> Beat 2
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)

    // Test top-nav "联系我" quick jump -> Beat 6 (direct 1-click email button visible on main stage!)
    await page.getByRole('button', { name: '联系我' }).click()
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)
    await expect(page.getByRole('button', { name: 'suplin00001@gmail.com' })).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '01b-stage-note-06-contact.png') })

    // Jump to Beat 7 -> Staggered Wave-Rise Gallery Wall
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(7))
    await page.waitForTimeout(1050)
    await page.screenshot({ path: resolve(outDir, '02-gallery-wall.png') })

    // 2. Audit ALL 6 Chapter Detail Archetypes!
    for (const ch of ALL_CHAPTERS) {
      await page.evaluate((slug) => window.__EDITORIAL_DEBUG__?.openChapter(slug), ch.slug)
      await page.waitForTimeout(580)

      // Audit zero SVGs + 4 unique decoded transparent WebPs in Band 2
      const bandAudit = await page.evaluate(async () => {
        const band2 = document.querySelector('[data-band="editorial-records"]')
        const svgs = band2 ? band2.querySelectorAll('svg').length : -1
        const imgs = band2 ? [...band2.querySelectorAll('img')] : []
        await Promise.all(
          imgs.map(
            (img) =>
              img.complete ||
              new Promise<void>((res) => {
                img.addEventListener('load', () => res(), { once: true })
                img.addEventListener('error', () => res(), { once: true })
              }),
          ),
        )
        const srcs = imgs.map((i) => i.getAttribute('src') || '')
        const uniqueSrcs = new Set(srcs)
        return {
          svgCount: svgs,
          imgCount: imgs.length,
          uniqueCount: uniqueSrcs.size,
          broken: imgs
            .filter((i) => !i.complete || i.naturalWidth < 400)
            .map((i) => i.getAttribute('src')),
        }
      })

      expect(bandAudit.svgCount, `${ch.slug} Band 2 must have 0 SVGs`).toBe(0)
      expect(bandAudit.imgCount, `${ch.slug} Band 2 must have 4 plates`).toBe(4)
      expect(bandAudit.uniqueCount, `${ch.slug} Band 2 must have 4 unique plates`).toBe(4)
      expect(bandAudit.broken, `${ch.slug} Band 2 broken images`).toEqual([])

      // Test real mouse wheel scrolling inside detail view
      await page.mouse.move(820, 460)
      await page.mouse.wheel(0, ch.scrollY)
      await page.waitForTimeout(480)

      const scrollTopAfterWheel = await page.evaluate(() => {
        const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
        return scroller ? scroller.scrollTop : -1
      })
      expect(scrollTopAfterWheel, `${ch.slug} detail view must scroll natively`).toBeGreaterThan(200)

      // Chapter-specific interaction verification
      if (ch.slug === 'fde-engine') {
        // Click Stationary Focal Vessel Tab 02 ("质量门禁与派单") inside Band 2 and verify content switches cleanly
        await page
          .locator('[data-band="editorial-records"]')
          .getByRole('button', { name: /质量门禁与派单/ })
          .click()
        await page.waitForTimeout(260)
        await expect(page.getByText('官方有效服务留痕达 168/183（91.8%）')).toBeVisible()
      }

      // Capture Band 2 hero archetype screenshot
      await page.screenshot({ path: resolve(outDir, `${ch.file}.png`) })

      // For NOTE.06, also capture the bottom Swiss Contact Nameplate
      if (ch.slug === 'builder-manifesto') {
        await page.evaluate(() => {
          const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
          if (scroller) scroller.scrollTop = scroller.scrollHeight
        })
        await page.waitForTimeout(480)
        await expect(
          page
            .locator('[data-band="editorial-records"]')
            .getByRole('button', { name: /suplin00001@gmail\.com/ }),
        ).toBeVisible()
        await page.screenshot({ path: resolve(outDir, 'detail-06-ddb-contact-nameplate.png') })
      }
    }

    // Close via ESC -> back to '/' cleanly
    await page.keyboard.press('Escape')
    await page.waitForTimeout(450)
    expect(new URL(page.url()).pathname).toBe('/')

    // 3. Large External Monitor 2200x1240 Spot Audit
    await page.setViewportSize({ width: 2200, height: 1240 })
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('smart-nib-matrix'))
    await page.waitForTimeout(550)
    await page.mouse.move(1100, 620)
    await page.mouse.wheel(0, 560)
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, 'bigscreen-2200-note-04-bento.png') })

    await page.keyboard.press('Escape')
    await page.waitForTimeout(350)

    // 4. Mobile 390x844 Zero Overflow across Exhibition + Detail View
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    const mobOverflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflowHome).toBeLessThanOrEqual(1)

    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('fde-engine'))
    await page.waitForTimeout(550)
    const mobOverflowDetail = await page.evaluate(() => {
      const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
      return scroller ? scroller.scrollWidth - scroller.clientWidth : 999
    })
    expect(mobOverflowDetail).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, 'mobile-390-note-01.png') })

    expect(consoleErrors).toEqual([])
  })
})
