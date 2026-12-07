import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

test.describe('Band 2 Non-SVG Claude Editorial Illustrations Verification', () => {
  test('verifies all 24 WebP illustrations load with zero SVGs in Band 2 across light and dark chapters', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/editorial-band2')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.setViewportSize({ width: 1360, height: 920 })
    await page.goto('/note/fde-engine?qa=1', { waitUntil: 'networkidle' })
    await page.waitForSelector('[data-band="editorial-records"]', { timeout: 15_000 })

    // Force eager decode of all 24 lazy images across all 6 mounted chapters by scrolling briefly to each chapter
    const chapters = [
      { idx: 0, name: 'note-01-light-terracotta' },
      { idx: 1, name: 'note-02-dark-charcoal' },
      { idx: 2, name: 'note-03-light-peach' },
      { idx: 3, name: 'note-04-dark-cobalt' },
      { idx: 4, name: 'note-05-light-sage' },
      { idx: 5, name: 'note-06-dark-stone' },
    ]

    for (const ch of chapters) {
      await page.evaluate((i) => {
        const scroller = document.querySelector('div.fixed.inset-0.overflow-y-auto') as HTMLElement | null
        const bands = scroller?.querySelectorAll('[data-band="editorial-records"]')
        const target = bands?.[i] as HTMLElement | undefined
        if (scroller && target) {
          const rect = target.getBoundingClientRect()
          scroller.scrollTop += rect.top - 96
        }
      }, ch.idx)
      await page.waitForTimeout(320)

      // Capture representative Light + Dark chapters for visual inspection
      if (ch.idx === 0 || ch.idx === 1 || ch.idx === 3 || ch.idx === 4 || ch.idx === 5) {
        await page.screenshot({ path: resolve(outDir, `${ch.name}.png`) })
      }
    }

    // Verify zero SVGs inside all 6 Band 2 sections and all 24 images decoded cleanly
    const audit = await page.evaluate(async () => {
      const bands = [...document.querySelectorAll('[data-band="editorial-records"]')]
      const svgs = bands.reduce((acc, el) => acc + el.querySelectorAll('svg').length, 0)
      const imgs = bands.flatMap((el) => [...el.querySelectorAll('img')])
      await Promise.all(
        imgs.map(
          (img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener('load', res, { once: true })
                  img.addEventListener('error', res, { once: true })
                }),
        ),
      )
      return {
        bandCount: bands.length,
        svgCount: svgs,
        totalImgs: imgs.length,
        brokenImgs: imgs
          .filter((img) => !img.complete || img.naturalWidth < 400)
          .map((img) => ({
            src: img.getAttribute('src'),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
          })),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      }
    })

    expect(audit.bandCount).toBe(6)
    expect(audit.svgCount).toBe(0)
    expect(audit.totalImgs).toBe(24)
    expect(audit.brokenImgs).toEqual([])
    expect(audit.overflowX).toBeLessThanOrEqual(1)
    expect(consoleErrors).toEqual([])
  })
})
