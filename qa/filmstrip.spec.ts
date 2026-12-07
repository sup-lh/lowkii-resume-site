import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const PROGRESS_STOPS = [0, 0.25, 0.5, 0.75, 1.0] as const

test.describe('Phase 3A Stripe Press Painted Stage & Curl Filmstrip Verification', () => {
  test('captures 3 painted worlds, split details, T0-T3 keyframes, and 5-frame curl filmstrip', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/filmstrip-latest')
    mkdirSync(outDir, { recursive: true })

    await page.goto('/?qa=1', { waitUntil: 'networkidle' })
    await page.waitForFunction(
      () =>
        window.__SCENE_DEBUG__ &&
        window.__SCENE_DEBUG__.phase !== 'phase1-harness' &&
        window.__SCENE_DEBUG__.getMetrics().drawCalls > 0,
      { timeout: 15_000 },
    )

    // 1. Capture T0 Shelf + 3 distinct Painted Hero Worlds (NOTE.01 Yosemite, NOTE.03 Church Twilight, NOTE.04 Monet Coast)
    const worlds = [
      { file: 'key-t0-shelf.png', state: 'SHELF_IDLE' as const, padId: undefined, sheet: 1 },
      { file: 'stripe-01-hero-yosemite.png', state: 'PAD_INSPECT' as const, padId: 'fde-engine', sheet: 1 },
      { file: 'stripe-03-hero-twilight.png', state: 'PAD_INSPECT' as const, padId: 'rag-multi-agent', sheet: 1 },
      { file: 'stripe-04-hero-monet.png', state: 'PAD_INSPECT' as const, padId: 'smart-nib-matrix', sheet: 1 },
      { file: 'key-t2-spread.png', state: 'SPREAD_READING' as const, padId: 'fde-engine', sheet: 1 },
      { file: 'key-t3-deskflip.png', state: 'DESK_FLIP_READING' as const, padId: 'fde-engine', sheet: 1 },
    ]

    for (const w of worlds) {
      await page.evaluate(async (k) => {
        const dbg = window.__SCENE_DEBUG__!
        dbg.setTurnProgress(0)
        await dbg.jumpToState(k.state, { padId: k.padId, sheet: k.sheet, progress: 0 })
      }, w)
      await page.waitForTimeout(380)
      await page.screenshot({ path: resolve(outDir, w.file) })
    }

    // 1.5 Capture Stripe Press Entry Lay-Flat Spine-Up (p=0.22), Mid-Tumble (p=0.50), Wave-Rise (p=5.45), and Night Accordion Shelf (p=6.0)
    await page.evaluate(async () => {
      const dbg = window.__SCENE_DEBUG__!
      await dbg.jumpToState('PAD_INSPECT', { padId: 'fde-engine', sheet: 1, progress: 0 })
      await dbg.setScrollProgress?.(0.22)
    })
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'scroll-018-spine-flat.png') })

    await page.evaluate(async () => {
      const dbg = window.__SCENE_DEBUG__!
      await dbg.setScrollProgress?.(0.5)
    })
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'scroll-050-tumble.png') })

    await page.evaluate(async () => {
      const dbg = window.__SCENE_DEBUG__!
      await dbg.setScrollProgress?.(5.45)
    })
    await page.waitForTimeout(320)
    await page.screenshot({ path: resolve(outDir, 'scroll-545-waverise.png') })

    // Switch to Night Gallery mode for Accordion Shelf parity check with stripe.press dark catalogue
    await page.getByRole('button', { name: '切换日夜画廊模式' }).click()
    await page.evaluate(async () => {
      const dbg = window.__SCENE_DEBUG__!
      await dbg.setScrollProgress?.(6.0)
    })
    await page.waitForTimeout(380)
    await page.screenshot({ path: resolve(outDir, 'scroll-600-accordion-night.png') })
    await page.getByRole('button', { name: '切换日夜画廊模式' }).click()
    await page.waitForTimeout(220)

    // 2. Capture Full /note/<slug> Detail Route: Band 1 Split, Band 2 Full-Width 2x2 Grid, and Band 3 -> NOTE.02 Midnight Transition!
    await page.evaluate(async () => {
      const dbg = window.__SCENE_DEBUG__!
      await dbg.jumpToState('PAD_INSPECT', { padId: 'fde-engine', sheet: 1, progress: 0 })
    })
    await page.waitForTimeout(220)
    await page.getByRole('button', { name: /VIEW DETAILS/ }).click()
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, 'stripe-01-details-split.png') })

    // Scroll down into Band 2 (Full-Width 2x2 Evidence Grid — zero 3D book obstruction!)
    await page.evaluate(() => {
      const scroller = document.querySelector('div.fixed.inset-0.overflow-y-auto') as HTMLElement | null
      if (scroller) scroller.scrollTop = 1050
    })
    await page.waitForTimeout(350)
    await page.screenshot({ path: resolve(outDir, 'detail-02-evidence-grid.png') })

    // Scroll down to Band 3 -> NOTE.02 Deep Midnight Chapter Transition!
    await page.evaluate(() => {
      const scroller = document.querySelector('div.fixed.inset-0.overflow-y-auto') as HTMLElement | null
      const articles = scroller?.querySelectorAll('article')
      if (scroller && articles && articles[1]) {
        scroller.scrollTop = (articles[1] as HTMLElement).offsetTop - 220
      }
    })
    await page.waitForTimeout(400)
    await page.screenshot({ path: resolve(outDir, 'detail-03-next-book-dark.png') })

    await page.getByRole('button', { name: /HIDE DETAILS/ }).click()
    await page.waitForTimeout(350)

    // 3. Capture 5-frame deterministic vellum page-curl filmstrip over the oil painting (0%..100%)
    for (const p of PROGRESS_STOPS) {
      const pct = Math.round(p * 100)
      const snap = await page.evaluate(async (progress) => {
        const dbg = window.__SCENE_DEBUG__!
        dbg.setVirtualTime(Math.round(progress * 680))
        await dbg.jumpToState('PAGE_TURNING', {
          padId: 'fde-engine',
          sheet: 1,
          progress,
        })
        return dbg.getState()
      }, p)

      expect(snap.state).toBe('PAGE_TURNING')
      expect(snap.turnProgress).toBeCloseTo(p, 2)
      await page.waitForTimeout(180)
      await page.screenshot({
        path: resolve(outDir, `turn-${String(pct).padStart(3, '0')}.png`),
      })
    }

    await page.evaluate(() => window.__SCENE_DEBUG__?.clearVirtualTime())
  })
})
