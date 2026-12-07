import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { FIELD_PADS } from '../spec/scene-contract'

const perfBudget = JSON.parse(
  readFileSync(resolve(process.cwd(), 'spec/perf-budget.json'), 'utf-8'),
)

test.describe('Phase 2+ Real WebGL Telemetry & Probe Contract', () => {
  test('mounts live R3F probe, verifies T0-T3 bounds & draw-call budget with zero console errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    await page.goto('/?qa=1', { waitUntil: 'networkidle' })

    // Wait until R3F Canvas mounts live Three.js telemetry adapter & loads twinring-pad.glb
    await page.waitForFunction(
      () =>
        window.__SCENE_DEBUG__ &&
        window.__SCENE_DEBUG__.phase !== 'phase1-harness' &&
        window.__SCENE_DEBUG__.getMetrics().drawCalls > 0,
      { timeout: 15_000 },
    )

    // 1. Verify T0 SHELF_IDLE — all 6 pads inside viewport, within draw-call budget!
    await page.evaluate(async () => {
      await window.__SCENE_DEBUG__!.jumpToState('SHELF_IDLE')
    })
    await page.waitForTimeout(300)

    const shelfReport = await page.evaluate((padIds) => {
      const dbg = window.__SCENE_DEBUG__!
      return {
        state: dbg.getState(),
        metrics: dbg.getMetrics(),
        bounds: padIds.map((id) => dbg.getPadBounds(id)),
      }
    }, FIELD_PADS.map((p) => p.id))

    console.log('[Telemetry T0 Shelf]', JSON.stringify(shelfReport.metrics))
    expect(shelfReport.state.state).toBe('SHELF_IDLE')
    expect(shelfReport.metrics.drawCalls).toBeLessThanOrEqual(perfBudget.runtimeLimits.maxDrawCalls)
    for (const b of shelfReport.bounds) {
      expect(b.isClipped, `Shelf pad ${b.padId} clipped: ${JSON.stringify(b)}`).toBe(false)
      expect(
        b.minMarginRatio,
        `Shelf pad ${b.padId} margin too tight: ${JSON.stringify(b)}`,
      ).toBeGreaterThanOrEqual(0.06)
    }

    // 2. Verify T1 PAD_INSPECT, T2 SPREAD_READING, T3 DESK_FLIP_READING active hero unclipped!
    for (const target of [
      { state: 'PAD_INSPECT' as const, sheet: 1 },
      { state: 'SPREAD_READING' as const, sheet: 2 },
      { state: 'DESK_FLIP_READING' as const, sheet: 3 },
    ]) {
      const report = await page.evaluate(async (t) => {
        const dbg = window.__SCENE_DEBUG__!
        dbg.setTurnProgress(0)
        await dbg.jumpToState(t.state, { padId: 'fde-engine', sheet: t.sheet, progress: 0 })
        await new Promise((r) => setTimeout(r, 120))
        return {
          state: dbg.getState(),
          metrics: dbg.getMetrics(),
          heroBounds: dbg.getPadBounds('fde-engine'),
        }
      }, target)

      console.log(`[Telemetry ${target.state}]`, JSON.stringify({ metrics: report.metrics, heroBounds: report.heroBounds }))
      expect(report.state.state).toBe(target.state)
      expect(report.metrics.drawCalls).toBeLessThanOrEqual(perfBudget.runtimeLimits.maxDrawCalls)
      expect(
        report.heroBounds.isClipped,
        `Hero pad clipped in ${target.state}: ${JSON.stringify(report.heroBounds)}`,
      ).toBe(false)
    }

    expect(consoleErrors).toEqual([])
  })
})
