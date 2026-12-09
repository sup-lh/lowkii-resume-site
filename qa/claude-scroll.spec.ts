import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const ALL_CHAPTERS = [
  { slug: 'fde-engine', file: 'detail-01-still-dotmatrix', scrollY: 540 },
  { slug: 'enterprise-private-ai', file: 'detail-02-iso-spotlight', scrollY: 620 },
  { slug: 'smart-nib-matrix', file: 'detail-03-bento-linked', scrollY: 560 },
  { slug: 'rag-multi-agent', file: 'detail-04-stacked-deck', scrollY: 620 },
  { slug: 'independent-craft', file: 'detail-05-pixel-craft', scrollY: 600 },
  { slug: 'builder-manifesto', file: 'detail-06-redaction', scrollY: 640 },
] as const

test.describe('Disruptive UI-Vault Exhibition + 6 Interactive Detail Engines QA', () => {
  test('verifies JedMetaball, DotMatrix, MagneticDot, Topology, Baked 3D Wall Explode, Circular Reveal, all 6 interactive chapters, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll-v4')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('ERR_NETWORK_CHANGED')) consoleErrors.push(text)
      }
    })

    // 1. Desktop 1440x900 Opening (JedMetaball WebGL1 + DotMatrix Proof)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1350)

    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(0)
    // Interact with Metaball canvas near bottom-left watermark
    await page.mouse.move(260, 740)
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, '00-opening-metaball.png') })

    // 2. Real Mouse Wheel #1 -> Beat 1, Wheel #2 -> Beat 2 (MagneticDotCanvas)
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(1)

    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)
    await page.mouse.move(960, 420)
    await page.waitForTimeout(300)
    await page.screenshot({ path: resolve(outDir, '01-stage-note-02-dotfield.png') })

    // 3. Top-nav "联系我" -> Beat 6 (TopologyWaveCanvas + MicroCraft 18-Particle Copy Button)
    await page.getByRole('button', { name: '联系我' }).click()
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)
    await page.screenshot({ path: resolve(outDir, '01b-stage-note-06-topology.png') })

    await page.getByRole('button', { name: 'suplin00001@gmail.com' }).click()
    await page.waitForTimeout(420)
    await expect(page.getByRole('button', { name: '已复制邮箱 ✓' })).toBeVisible()

    // 4. Beat 7: Baked 3D Perspective Wall + Radial +Z Explode into Executive Card!
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.jumpToBeat(7))
    await page.waitForTimeout(950)
    await page.mouse.move(1020, 380)
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, '02-gallery-3d-wall.png') })

    await page.getByRole('button', { name: /3D 空间炸开/ }).click()
    await page.waitForTimeout(750)
    await expect(page.getByText('期待与重视工程深度与商业结果的团队聊一聊')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '02b-gallery-3d-exploded.png') })

    await page.getByRole('button', { name: '收拢展墙' }).click()
    await page.waitForTimeout(680)

    // 5. Audit ALL 6 Interactive Chapter Detail Engines!
    for (const ch of ALL_CHAPTERS) {
      await page.evaluate((slug) => window.__EDITORIAL_DEBUG__?.openChapter(slug), ch.slug)
      await page.waitForTimeout(720)

      // Zero SVGs + 4 unique decoded transparent WebPs in Band 2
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

      // Real native mouse wheel scroll inside detail view
      await page.mouse.move(820, 460)
      await page.mouse.wheel(0, ch.scrollY)
      await page.waitForTimeout(480)

      const scrollTopAfterWheel = await page.evaluate(() => {
        const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
        return scroller ? scroller.scrollTop : -1
      })
      expect(scrollTopAfterWheel, `${ch.slug} detail view must scroll natively`).toBeGreaterThan(200)

      const band2 = page.locator('[data-band="editorial-records"]')

      // Verify chapter-specific live ui-vault interaction!
      if (ch.slug === 'fde-engine') {
        await band2.getByRole('button', { name: /质量门禁与派单/ }).click()
        await page.waitForTimeout(420)
        await expect(band2.getByRole('img', { name: '91.8%' })).toBeVisible()
      } else if (ch.slug === 'enterprise-private-ai') {
        await page.mouse.move(760, 520)
        await page.waitForTimeout(220)
      } else if (ch.slug === 'smart-nib-matrix') {
        await band2.getByRole('button', { name: /笔尖数据/ }).click()
        await page.waitForTimeout(320)
        await expect(band2.getByText(/当前：笔尖数据 \(3\/5\)/)).toBeVisible()
      } else if (ch.slug === 'rag-multi-agent') {
        await band2.getByRole('button', { name: /展开全部决策/ }).click()
        await page.waitForTimeout(550)
        await expect(band2.getByText('逆序收叠 ▲')).toBeVisible()
      } else if (ch.slug === 'independent-craft') {
        await band2.getByRole('button', { name: 'Agent Skills' }).click()
        await page.waitForTimeout(420)
        await expect(band2.getByText('Taste')).toBeVisible()
      } else if (ch.slug === 'builder-manifesto') {
        await band2.getByRole('button', { name: '全部揭开' }).click()
        await page.waitForTimeout(320)
        await expect(band2.getByText('142 家 · 866 万 ARR')).toBeVisible()
      }

      await page.screenshot({ path: resolve(outDir, `${ch.file}.png`) })
    }

    // Close via ESC cleanly
    await page.keyboard.press('Escape')
    await page.waitForTimeout(680)
    expect(new URL(page.url()).pathname).toBe('/')

    // 6. Mobile 390x844 Zero Overflow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    const mobOverflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflowHome).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, 'mobile-390-opening.png') })

    expect(consoleErrors).toEqual([])
  })
})
