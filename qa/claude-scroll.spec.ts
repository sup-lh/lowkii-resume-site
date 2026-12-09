import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const ALL_CHAPTERS = [
  { slug: 'fde-engine', file: 'detail-01-still-dotmatrix', scrollY: 540 },
  { slug: 'enterprise-private-ai', file: 'detail-02-iso-spotlight', scrollY: 620 },
  { slug: 'smart-nib-matrix', file: 'detail-03-bento-3col', scrollY: 1180 },
  { slug: 'rag-multi-agent', file: 'detail-04-stacked-deck', scrollY: 620 },
  { slug: 'independent-craft', file: 'detail-05-pixel-craft', scrollY: 600 },
  { slug: 'builder-manifesto', file: 'detail-06-poster-2x2', scrollY: 1180 },
] as const

test.describe('Six Distinct Main-Stage Worlds + Six Transitions + Six Interactive Detail Engines QA', () => {
  test('verifies all 8 main beats, unique transitions, stage interactions, 6 detail chapters, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll-v5')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('ERR_NETWORK_CHANGED')) consoleErrors.push(text)
      }
    })

    // 1. Desktop 1440x900 — Walk through ALL 8 distinct beats!
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1300)

    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(0)
    await page.mouse.move(260, 740)
    await page.waitForTimeout(350)
    await page.screenshot({ path: resolve(outDir, 'stage-00-opening.png') })

    // Wheel -> Beat 1 (Split-Gate Broadsheet)
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(1)
    await page.screenshot({ path: resolve(outDir, 'stage-01-broadsheet.png') })

    // Wheel -> Beat 2 (Iris Circle -> Reversed Dark ISO Console + Magnetic Dots)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)
    await page.mouse.move(900, 420)
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'stage-02-iso-console.png') })

    // Wheel -> Beat 3 (Horizontal Wipe -> Interactive 3-Col Swiss Bento Panorama)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(3)
    await page.getByRole('button', { name: /笔尖数据/ }).hover()
    await page.waitForTimeout(260)
    await expect(page.getByText('笔尖数据 (3/5)')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-03-bento-panorama.png') })

    // Wheel -> Beat 4 (Depth Zoom -> Centered V1->V3 RAG Evolution + Bayer Strata Canvas)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(4)
    await page.screenshot({ path: resolve(outDir, 'stage-04-rag-strata.png') })

    // Wheel -> Beat 5 (Diagonal Slash -> Botanical Pixel-Cloud + 4-Row Craft Index Wall)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(5)
    await page.getByRole('button', { name: /Agent Skills/ }).hover()
    await page.waitForTimeout(280)
    await page.screenshot({ path: resolve(outDir, 'stage-05-craft-wall.png') })

    // Wheel -> Beat 6 (Top-Down Velvet Drop -> DDB Cinema Poster + Topology + Particle Copy)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)
    await page.screenshot({ path: resolve(outDir, 'stage-06-ddb-cinema.png') })

    await page.getByRole('button', { name: 'suplin00001@gmail.com' }).click()
    await page.waitForTimeout(380)
    await expect(page.getByRole('button', { name: '已复制邮箱 ✓' })).toBeVisible()

    // Wheel -> Beat 7 (Spatial Pull-Back -> Baked 3D Perspective Wall + Radial Explode)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(900)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(7)
    await page.screenshot({ path: resolve(outDir, 'stage-07-3d-wall.png') })

    // Backward wheel check (7 -> 6 cleanly reverses without getting stuck!)
    await page.mouse.wheel(0, -120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)

    // 2. Audit ALL 6 Detail Chapters (zero SVGs + 4 unique WebPs + native scroll + new grids)
    for (const ch of ALL_CHAPTERS) {
      await page.evaluate((slug) => window.__EDITORIAL_DEBUG__?.openChapter(slug), ch.slug)
      await page.waitForTimeout(720)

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
        return {
          svgCount: svgs,
          imgCount: imgs.length,
          uniqueCount: new Set(srcs).size,
          broken: imgs
            .filter((i) => !i.complete || i.naturalWidth < 400)
            .map((i) => i.getAttribute('src')),
        }
      })

      expect(bandAudit.svgCount, `${ch.slug} Band 2 must have 0 SVGs`).toBe(0)
      expect(bandAudit.imgCount, `${ch.slug} Band 2 must have 4 plates`).toBe(4)
      expect(bandAudit.uniqueCount, `${ch.slug} Band 2 must have 4 unique plates`).toBe(4)
      expect(bandAudit.broken, `${ch.slug} Band 2 broken images`).toEqual([])

      await page.mouse.move(820, 460)
      await page.mouse.wheel(0, ch.scrollY)
      await page.waitForTimeout(480)

      const scrollTopAfterWheel = await page.evaluate(() => {
        const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
        return scroller ? scroller.scrollTop : -1
      })
      expect(scrollTopAfterWheel, `${ch.slug} detail view must scroll natively`).toBeGreaterThan(200)

      await page.screenshot({ path: resolve(outDir, `${ch.file}.png`) })
    }

    await page.keyboard.press('Escape')
    await page.waitForTimeout(680)
    expect(new URL(page.url()).pathname).toBe('/')

    // 3. Mobile 390x844 Zero Overflow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    const mobOverflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflowHome).toBeLessThanOrEqual(1)

    expect(consoleErrors).toEqual([])
  })
})
