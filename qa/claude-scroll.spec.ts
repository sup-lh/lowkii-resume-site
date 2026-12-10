import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const ALL_CHAPTERS = [
  { slug: 'fde-engine', file: 'detail-01-leader', scrollY: 540 },
  { slug: 'flagship-clients', file: 'detail-03-clients', scrollY: 620 },
  { slug: 'smart-nib-matrix', file: 'detail-04-saas', scrollY: 560 },
  { slug: 'builder-craft', file: 'detail-05-craft', scrollY: 560 },
] as const

test.describe('Five-Pillar Golden 7-Beat Exhibition QA', () => {
  test('verifies all 7 beats, FDE CDN video reel, 5-card 3D burst, 4 deep details, legacy routes, /llms, and zero errors', async ({
    page,
  }) => {
    const outDir = resolve(process.cwd(), 'qa/runs/claude-scroll-v7')
    mkdirSync(outDir, { recursive: true })

    const consoleErrors: string[] = []
    page.on('pageerror', (err) => consoleErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text()
        if (!text.includes('ERR_NETWORK_CHANGED')) consoleErrors.push(text)
      }
    })

    // 1. Desktop 1440x900 — Walk through ALL 7 beats!
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1200)

    const initialBodyText = await page.evaluate(() => document.body.innerText)
    expect(initialBodyText).not.toContain('林辉 · Lowkii · 深圳')
    expect(initialBodyText).not.toContain('经典单栏简历')
    expect(initialBodyText).not.toContain('经典简历')
    expect(initialBodyText).not.toContain('/llms.txt')

    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(0)
    await page.mouse.move(260, 740)
    await page.waitForTimeout(300)
    await page.screenshot({ path: resolve(outDir, 'stage-00-opening.png') })

    // Beat 1: 01 Leader Experience (From Frontline to Scale)
    await page.mouse.move(720, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(1)
    await page.getByRole('button', { name: '放大与结果' }).click()
    await page.waitForTimeout(320)
    await expect(page.getByText('106.65').first()).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-01-leader.png') })

    // Beat 2: 02 FDE Artifacts Video Screening Room (capture mid-flight forward sheet glide!)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'transition-forward-01-to-02.png') })
    await page.waitForTimeout(650)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)
    await expect(page.getByText('FDE 产物放映厅').first()).toBeVisible()
    await page.getByRole('button', { name: /海外增长工作台/ }).first().click()
    await page.waitForTimeout(280)
    await page.getByRole('button', { name: /经营决策工作台/ }).first().click()
    await page.waitForTimeout(300)
    await page.screenshot({ path: resolve(outDir, 'stage-02-reel.png') })

    // Beat 3: 03 Flagship Client Architectures (Unified Pengni + GL.iNet + Bailu RAG + Yifangwei/Haixing)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(3)
    await page.getByRole('button', { name: /白鹿会 RAG/ }).click()
    await page.waitForTimeout(320)
    await expect(page.getByText('主动弃自研').first()).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-03-clients-bailu.png') })
    await page.getByRole('button', { name: /一方蔚/ }).click()
    await page.waitForTimeout(320)
    await page.screenshot({ path: resolve(outDir, 'stage-03-clients-agent.png') })

    // Beat 4: 04 Previous Role 2025 Commercial SaaS (Wire-Free 3-Layer Slab: 3 Apps -> Tenant Mall -> 5 Shared Bedrock)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(4)
    await page.screenshot({ path: resolve(outDir, 'stage-04-saas.png') })
    await page.getByRole('button', { name: /应用商城/ }).first().click()
    await page.waitForTimeout(300)
    await expect(page.getByText('统筹作文 · 作图 · 学习中心的租户与后台管理')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-04-saas-hub.png') })

    // Beat 5: 05 Full-Stack Systems, Career Timeline, Production Stack & 6 Real Hardcore Systems
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(5)
    await expect(page.getByText('履历、技术栈与独立架构的系统')).toBeVisible()
    await page.getByRole('button', { name: /REEYO 经营决策工作台/ }).first().click()
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'stage-05-craft-01.png') })
    await page.getByRole('button', { name: /DoudouAI/ }).first().click()
    await page.waitForTimeout(280)
    await expect(page.getByText(/8 服务/).first()).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-05-craft.png') })

    await page.getByRole('button', { name: 'suplin00001@gmail.com' }).click()
    await page.waitForTimeout(350)
    await expect(page.getByRole('button', { name: '已复制邮箱 ✓' })).toBeVisible()

    // Beat 6: Five-Card 3D Perspective Wall + Scroll-Down 3D Burst Direct Offer Pedestal
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(900)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)
    const launchDock = page.getByRole('button', { name: /炸开 3D 展墙/ })
    await expect(launchDock).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-06-5wall.png') })

    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(820)
    await expect(page.getByText('期待与重视工程深度与商业结果的团队聊一聊')).toBeVisible()
    await page.screenshot({ path: resolve(outDir, 'stage-06-exploded.png') })

    // Backward wheel check (Exploded -> Beat 6 -> Beat 5)
    await page.mouse.wheel(0, -120)
    await page.waitForTimeout(760)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(6)
    await expect(launchDock).toBeVisible()

    await page.mouse.wheel(0, -120)
    await page.waitForTimeout(260)
    await page.screenshot({ path: resolve(outDir, 'transition-backward-06-to-05.png') })
    await page.waitForTimeout(600)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(5)

    // 2. Audit ALL 4 Unified Detail Monographs (zero cartoon bitmaps + native scroll)
    for (const ch of ALL_CHAPTERS) {
      await page.evaluate((slug) => window.__EDITORIAL_DEBUG__?.openChapter(slug), ch.slug)
      await page.waitForTimeout(700)

      const bandAudit = await page.evaluate(() => {
        const band2 = document.querySelector('[data-band="editorial-records"]')
        const webpImgs = band2
          ? [...band2.querySelectorAll('img')].filter((i) => (i.getAttribute('src') || '').includes('/illustrations/')).length
          : -1
        return { webpImgs }
      })
      expect(bandAudit.webpImgs, `${ch.slug} Band 2 must have 0 cartoon bitmaps`).toBe(0)

      await page.mouse.move(820, 460)
      await page.mouse.wheel(0, ch.scrollY)
      await page.waitForTimeout(480)

      const scrollTopAfterWheel = await page.evaluate(() => {
        const scroller = document.querySelector('[data-detail-scroller="true"]') as HTMLElement | null
        return scroller ? scroller.scrollTop : -1
      })
      expect(scrollTopAfterWheel, `${ch.slug} detail view must scroll natively`).toBeGreaterThan(200)
      await page.screenshot({ path: resolve(outDir, `${ch.file}.png`) })
      if (ch.slug === 'builder-craft') {
        await page.evaluate(() => {
          const el = document.querySelector<HTMLElement>('[data-detail-scroller="true"]')
          if (el) el.scrollTop = 1350
        })
        await page.waitForTimeout(350)
        await page.screenshot({ path: resolve(outDir, 'detail-05-craft-deep.png') })
      }
    }

    await page.keyboard.press('Escape')
    await page.waitForTimeout(650)
    expect(new URL(page.url()).pathname).toBe('/')

    // 3. Verify legacy slug redirects + /reel + /llms + raw /llms.txt
    await page.goto('/note/rag-multi-agent', { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    await expect(
      page.locator('[data-detail-scroller="true"]').getByText('标杆客户攻坚与架构取舍').first(),
    ).toBeVisible()

    await page.goto('/reel', { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    expect(await page.evaluate(() => window.__EDITORIAL_DEBUG__?.getBeat())).toBe(2)

    const rawResp = await page.request.get('/llms.txt')
    expect(rawResp.status()).toBe(200)
    expect(await rawResp.text()).toContain('Five-Pillar Architecture')

    await page.goto('/llms', { waitUntil: 'networkidle' })
    await page.waitForTimeout(450)
    await expect(page.getByText('面向 AI Agent 与决策者的结构化事实档案')).toBeVisible()

    // 4. Mobile 390x844 Zero Overflow
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(550)
    const mobOverflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(mobOverflowHome).toBeLessThanOrEqual(1)

    expect(consoleErrors).toEqual([])
  })
})
