import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

test.describe('Phase 4 Mobile & Tablet Responsive Verification', () => {
  test('verifies 390x844 mobile & 820x1180 tablet zero overflow, clean WebGL & detail route', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/filmstrip-latest')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    // 1. Mobile 390x844 Hero + Detail Route
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/?qa=1', { waitUntil: 'networkidle' })
    await page.waitForFunction(
      () =>
        window.__SCENE_DEBUG__ &&
        window.__SCENE_DEBUG__.phase !== 'phase1-harness' &&
        window.__SCENE_DEBUG__.getMetrics().drawCalls > 0,
      { timeout: 15_000 },
    )
    await page.evaluate(async () => {
      await window.__SCENE_DEBUG__!.jumpToState('PAD_INSPECT', {
        padId: 'fde-engine',
        sheet: 1,
        progress: 0,
      })
    })
    await page.waitForTimeout(350)

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobileOverflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, 'mobile-390-hero.png') })

    await page.getByRole('button', { name: /VIEW DETAILS/ }).click()
    await page.waitForTimeout(400)
    const mobileDetailOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobileDetailOverflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, 'mobile-390-detail.png') })

    await page.getByRole('button', { name: /HIDE DETAILS/ }).click()
    await page.waitForTimeout(250)

    // 2. Tablet 820x1180 Hero + Detail Split
    await page.setViewportSize({ width: 820, height: 1180 })
    await page.waitForTimeout(300)
    const tabletOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(tabletOverflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, 'tablet-820-hero.png') })

    expect(consoleErrors).toEqual([])
  })
})
