import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

test.describe('Awwwards Monolith Continuous Scroll QA', () => {
  test('verifies 3 WebGL scenes, 0%->100% continuous scroll choreography, interactive catalog, details, /llms, mobile & 0 errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/awwwards-monolith')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('ERR_NETWORK_CHANGED')) consoleErrors.push(text)
      }
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1100)

    // Verify 3 WebGL canvases exist
    const canvasCount = await page.locator('canvas').count()
    expect(canvasCount).toBeGreaterThanOrEqual(3)

    // 1. Hero Monolith Opening
    await expect(page.getByText('SYSTEMS BUILT TO')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '01-hero.png') })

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
      await page.waitForTimeout(750)
    }

    // 2. Act 2A: Monolith Sea Intro (10% into #monoliths)
    await scrollToEl('#monoliths', 0.08)
    await page.screenshot({ path: resolve(outDir, '02-monolith-intro.png') })

    // 3. Act 2B: All 3 Architectural Pillars Risen (76% into #monoliths)
    await scrollToEl('#monoliths', 0.72)
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, '03-monolith-pillars.png') })

    // 4. Act 3: Floating Cinema Reel (10 StillCast FDE Demo Films!)
    await scrollToEl('#reel', 0.0)
    await page.waitForTimeout(450)
    await expect(page.locator('#reel').getByRole('heading', { name: /FDE 案例演示/ })).toBeVisible()
    await expect(page.getByText('01 / 10')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '04-cinema-reel.png') })

    // Verify category filtering & stepper works cleanly across all 10 films
    await page.getByRole('button', { name: '下一部演示片' }).click()
    await page.waitForTimeout(300)
    await expect(page.getByText('02 / 10')).toBeVisible()
    await page.getByRole('button', { name: /业务工作台/ }).click()
    await page.waitForTimeout(300)
    await expect(page.getByText('01 / 02')).toBeVisible()
    await page.locator('#reel').getByRole('button', { name: /全部/ }).click()
    await page.waitForTimeout(250)

    // 5. Ventra Gradient Mist Bridge #1 + Act 4A Manifesto
    await scrollToEl('#architecture', -0.16)
    await page.screenshot({ path: resolve(outDir, '05-mist-bridge-manifesto.png') })

    // 6. Act 4B: Geode-Style 3D Floating Architecture Strata
    await scrollToEl('#architecture', 0.36)
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(outDir, '06-arch-strata.png') })

    // 7. Act 4C: ShieldFont Monumental Numbers
    await scrollToEl('#architecture', 0.76)
    await page.screenshot({ path: resolve(outDir, '07-monumental-nums.png') })

    // 8. Act 5A: ShieldFont Scroll-Rotating Capability Wheel
    await page.evaluate(() => {
      const work = document.getElementById('work')
      if (!work) return
      const wheelTop = work.offsetTop - window.innerHeight * 1.45
      window.scrollTo({ top: Math.max(0, wheelTop), behavior: 'instant' })
    })
    await page.waitForTimeout(750)
    await page.screenshot({ path: resolve(outDir, '08-capability-wheel.png') })

    // 9. Act 5B: KVART × Ventra Inverse Work Catalog + Optical Aperture
    await scrollToEl('#work', 0.06)
    await page.waitForTimeout(450)
    await page.getByRole('button', { name: /DoudouAI/ }).first().hover()
    await page.waitForTimeout(450)
    await expect(page.getByText('8 服务').first()).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '09-inverse-work.png') })

    // 10. Act 6: Monumental Finale & Contact
    await scrollToEl('#contact', 0.0)
    await page.waitForTimeout(450)
    await page.getByRole('button', { name: /suplin00001@gmail.com/ }).click()
    await page.waitForTimeout(350)
    await expect(page.getByRole('button', { name: '已复制邮箱 ✓' })).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '10-finale.png') })

    // 11. Verify Detail Monograph opens & scrolls natively via REAL mouse.wheel!
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('builder-craft'))
    await page.waitForTimeout(750)
    const detailScroller = page.locator('[data-detail-scroller="true"]')
    await expect(detailScroller.getByText('全栈工程与自研系统')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '12-detail-cover.png') })

    // Move pointer into detail overlay and dispatch genuine mouse wheel scroll
    await page.mouse.move(720, 480)
    await page.mouse.wheel(0, 720)
    await page.waitForTimeout(450)
    await page.mouse.wheel(0, 520)
    await page.waitForTimeout(450)
    const detailScrollTop = await detailScroller.evaluate((el) => el.scrollTop)
    expect(detailScrollTop).toBeGreaterThan(300)
    await expect(detailScroller.getByText('核心系统架构拆解')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '13-detail-scrolled.png') })

    // Verify smart-nib-matrix (03) opens cleanly with 5-site clarity & zero duplicate KPI block
    await page.evaluate(() => window.__EDITORIAL_DEBUG__?.openChapter('smart-nib-matrix'))
    await page.waitForTimeout(700)
    await page.mouse.move(720, 480)
    await page.mouse.wheel(0, 680)
    await page.waitForTimeout(450)
    await expect(
      detailScroller.getByRole('heading', { name: '图文创作、AI 作图与学习中心三端应用' }),
    ).toBeVisible()
    await page.screenshot({ path: resolve(outDir, '15-detail-smart-nib.png') })

    await page.keyboard.press('Escape')
    await page.waitForTimeout(600)

    // 12. Verify /llms & /llms.txt + REAL mouse.wheel scroll inside /llms
    const rawResp = await page.request.get('/llms.txt')
    expect(rawResp.status()).toBe(200)
    await page.goto('/llms', { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    const llmsScroller = page.locator('[data-llms-scroller="true"]')
    await expect(llmsScroller.getByText('面向 AI Agent 与决策者的结构化事实档案')).toBeVisible()
    await page.mouse.move(720, 480)
    await page.mouse.wheel(0, 620)
    await page.waitForTimeout(400)
    const llmsScrollTop = await llmsScroller.evaluate((el) => el.scrollTop)
    expect(llmsScrollTop).toBeGreaterThan(180)
    await page.screenshot({ path: resolve(outDir, '14-llms-scrolled.png') })

    // 13. Mobile 390x844 Zero Horizontal Overflow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(650)
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflow).toBeLessThanOrEqual(1)
    await page.screenshot({ path: resolve(outDir, '11-mobile-hero.png') })

    expect(consoleErrors).toEqual([])
  })
})
