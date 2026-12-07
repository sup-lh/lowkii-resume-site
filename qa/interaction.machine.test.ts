import { describe, expect, it } from 'vitest'
import { createActor } from 'xstate'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { galleryMachine } from '../spec/interaction.machine'
import {
  FIELD_PADS,
  REQUIRED_GLB_NODES,
  REQUIRED_MATERIAL_SLOTS,
} from '../spec/scene-contract'
import perfBudget from '../spec/perf-budget.json'

describe('Phase 1 — XState v5 Gallery Choreography Contract', () => {
  it('completes T0 -> T1 -> T2 -> T3 -> T0 cleanly with zero race conditions', () => {
    const actor = createActor(galleryMachine).start()
    expect(actor.getSnapshot().value).toBe('SHELF_IDLE')

    // T0 hover & select Pad 01
    actor.send({ type: 'HOVER_PAD', padId: 'fde-engine' })
    expect(actor.getSnapshot().context.hoveredPadId).toBe('fde-engine')

    actor.send({ type: 'SELECT_PAD', padId: 'fde-engine' })
    expect(actor.getSnapshot().value).toBe('PAD_EXTRACTING')
    expect(actor.getSnapshot().context.activePadId).toBe('fde-engine')

    // T1 arrived
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('PAD_INSPECT')

    // T1 -> T2 (180° spread open via sticky tab #3)
    actor.send({ type: 'OPEN_TAB', tabIndex: 3 })
    expect(actor.getSnapshot().value).toBe('SPREAD_OPENING')
    expect(actor.getSnapshot().context.currentSheet).toBe(3)
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('SPREAD_READING')

    // T2 page turn forward (sheet 3 -> 4)
    actor.send({ type: 'TURN_NEXT' })
    expect(actor.getSnapshot().value).toBe('PAGE_TURNING')
    expect(actor.getSnapshot().context.targetSheet).toBe(4)

    // Mutex lock: rapid second TURN_NEXT mid-flight is strictly ignored!
    actor.send({ type: 'TURN_NEXT' })
    expect(actor.getSnapshot().context.targetSheet).toBe(4)

    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('SPREAD_READING')
    expect(actor.getSnapshot().context.currentSheet).toBe(4)

    // T2 -> T3 (360° Desk Flip mode)
    actor.send({ type: 'ENTER_DESK_FLIP' })
    expect(actor.getSnapshot().value).toBe('DESK_FLIP_ENTERING')
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('DESK_FLIP_READING')
    expect(actor.getSnapshot().context.readingMode).toBe('deskFlip360')

    // Page turn inside T3 returns back to DESK_FLIP_READING (not SPREAD_READING!)
    actor.send({ type: 'TURN_NEXT' })
    expect(actor.getSnapshot().value).toBe('PAGE_TURNING')
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('DESK_FLIP_READING')
    expect(actor.getSnapshot().context.currentSheet).toBe(5)

    // Boundary clamp: sheet 5 cannot turn further forward
    actor.send({ type: 'TURN_NEXT' })
    expect(actor.getSnapshot().value).toBe('DESK_FLIP_READING')

    // Return all the way to shelf: SPREAD_CLOSING -> PAD_RETURNING -> SHELF_IDLE
    actor.send({ type: 'RETURN_TO_SHELF' })
    expect(actor.getSnapshot().value).toBe('SPREAD_CLOSING')
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('PAD_RETURNING')
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('SHELF_IDLE')
    expect(actor.getSnapshot().context.activePadId).toBeNull()
  })

  it('queues mid-turn pad switch: finishes curl -> closes spread -> returns old pad -> extracts new pad', () => {
    const actor = createActor(galleryMachine).start()
    actor.send({ type: 'SELECT_PAD', padId: 'fde-engine' })
    actor.send({ type: 'ANIMATION_DONE' })
    actor.send({ type: 'OPEN_SPREAD' })
    actor.send({ type: 'ANIMATION_DONE' })

    // Start turning page 1 -> 2
    actor.send({ type: 'TURN_NEXT' })
    expect(actor.getSnapshot().value).toBe('PAGE_TURNING')

    // User clicks another pad mid-page-turn!
    actor.send({ type: 'SELECT_PAD', padId: 'rag-multi-agent' })
    expect(actor.getSnapshot().value).toBe('PAGE_TURNING')
    expect(actor.getSnapshot().context.pendingPadId).toBe('rag-multi-agent')

    // Step 1: Curl completes -> immediately enters SPREAD_CLOSING
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('SPREAD_CLOSING')

    // Step 2: Spread closes -> enters PAD_RETURNING
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('PAD_RETURNING')

    // Step 3: Old pad returns -> automatically chains into PAD_EXTRACTING(rag-multi-agent)!
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('PAD_EXTRACTING')
    expect(actor.getSnapshot().context.activePadId).toBe('rag-multi-agent')
    expect(actor.getSnapshot().context.pendingPadId).toBeNull()

    // Step 4: New pad arrives at PAD_INSPECT cleanly at sheet 1
    actor.send({ type: 'ANIMATION_DONE' })
    expect(actor.getSnapshot().value).toBe('PAD_INSPECT')
    expect(actor.getSnapshot().context.currentSheet).toBe(1)
  })

  it('rejects unknown pad IDs and clamps tab indices strictly to 1..5', () => {
    const actor = createActor(galleryMachine).start()
    actor.send({ type: 'SELECT_PAD', padId: 'non-existent-pad' })
    expect(actor.getSnapshot().value).toBe('SHELF_IDLE')

    actor.send({ type: 'SELECT_PAD', padId: FIELD_PADS[0].id })
    actor.send({ type: 'ANIMATION_DONE' })
    actor.send({ type: 'OPEN_TAB', tabIndex: 99 })
    expect(actor.getSnapshot().context.currentSheet).toBe(5)
  })
})

describe('Phase 0 -> Phase 1 Asset Manifest Integrity Gate', () => {
  it('verifies assets/manifest.json satisfies scene-contract.ts and perf-budget.json', () => {
    const manifestPath = resolve(process.cwd(), 'assets/manifest.json')
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'))

    expect(manifest.fileSizeBytes).toBeLessThanOrEqual(perfBudget.assetLimits.maxSingleGlbBytes)
    expect(manifest.totalTriangles).toBeLessThanOrEqual(perfBudget.assetLimits.maxTrianglesPerBox)
    expect(Math.abs(manifest.boundingBoxMetersYUp.minY)).toBeLessThanOrEqual(0.0005)

    const nodeNames = new Set(manifest.nodes.map((n: { name: string }) => n.name))
    for (const reqNode of REQUIRED_GLB_NODES) {
      expect(nodeNames.has(reqNode), `Missing required GLB node: ${reqNode}`).toBe(true)
    }

    const matSlots = new Set(manifest.materialSlots)
    for (const reqMat of REQUIRED_MATERIAL_SLOTS) {
      expect(matSlots.has(reqMat), `Missing required material slot: ${reqMat}`).toBe(true)
    }
  })
})
