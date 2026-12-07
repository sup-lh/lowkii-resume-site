/**
 * Interaction Machine Contract — XState v5 (Phase 1 TD Constitution)
 *
 * Enforces strict single-focus choreography across T0 -> T1 -> T2 -> T3:
 *   T0: SHELF_IDLE
 *   T1: PAD_EXTRACTING -> PAD_INSPECT (with hover pop-out sticky tabs 1..5)
 *   T2: SPREAD_OPENING -> SPREAD_READING <-> PAGE_TURNING (180° twin-ring flat spread)
 *   T3: DESK_FLIP_ENTERING -> DESK_FLIP_READING <-> PAGE_TURNING (360° folded-back desk easel)
 *   Exit: SPREAD_CLOSING -> PAD_RETURNING -> SHELF_IDLE (or chained PAD_EXTRACTING for queued switch)
 *
 * Zero concurrent animation collisions. Every transition animation completes via ANIMATION_DONE.
 */

import { assign, setup } from 'xstate'
import { FIELD_PADS, TWINRING_PAD_SPEC } from './scene-contract'

export type ReadingMode = 'spread180' | 'deskFlip360'
export type TurnDirection = 'forward' | 'backward'
export type CloseDestination = 'inspect' | 'returnToShelf' | 'switchPad'

export type GalleryStateName =
  | 'SHELF_IDLE'
  | 'PAD_EXTRACTING'
  | 'PAD_INSPECT'
  | 'SPREAD_OPENING'
  | 'SPREAD_READING'
  | 'DESK_FLIP_ENTERING'
  | 'DESK_FLIP_READING'
  | 'PAGE_TURNING'
  | 'SPREAD_CLOSING'
  | 'PAD_RETURNING'

export interface GalleryContext {
  activePadId: string | null
  hoveredPadId: string | null
  hoveredTabIndex: number | null
  currentSheet: number
  targetSheet: number
  turnDirection: TurnDirection
  readingMode: ReadingMode
  pendingPadId: string | null
  pendingSheet: number | null
  closeDestination: CloseDestination
}

export type GalleryEvent =
  | { type: 'HOVER_PAD'; padId: string | null }
  | { type: 'HOVER_TAB'; tabIndex: number | null }
  | { type: 'SELECT_PAD'; padId: string }
  | { type: 'OPEN_SPREAD'; sheet?: number }
  | { type: 'OPEN_TAB'; tabIndex: number }
  | { type: 'ENTER_DESK_FLIP'; sheet?: number }
  | { type: 'EXIT_DESK_FLIP' }
  | { type: 'TURN_NEXT' }
  | { type: 'TURN_PREV' }
  | { type: 'JUMP_SHEET'; sheet: number }
  | { type: 'CLOSE_SPREAD' }
  | { type: 'RETURN_TO_SHELF' }
  | { type: 'ANIMATION_DONE' }
  | {
      type: 'FORCE_JUMP_STATE'
      state: GalleryStateName
      padId?: string
      sheet?: number
    }

const MAX_SHEET = TWINRING_PAD_SPEC.vellumSheetCount
const VALID_PAD_IDS = new Set<string>(FIELD_PADS.map((p) => p.id))

function clampSheet(sheet: number): number {
  return Math.max(1, Math.min(MAX_SHEET, Math.round(sheet)))
}

function isValidPadId(padId: string | undefined): padId is string {
  return typeof padId === 'string' && VALID_PAD_IDS.has(padId)
}

export const INITIAL_GALLERY_CONTEXT: GalleryContext = {
  activePadId: null,
  hoveredPadId: null,
  hoveredTabIndex: null,
  currentSheet: 1,
  targetSheet: 1,
  turnDirection: 'forward',
  readingMode: 'spread180',
  pendingPadId: null,
  pendingSheet: null,
  closeDestination: 'inspect',
}

export const galleryMachine = setup({
  types: {
    context: {} as GalleryContext,
    events: {} as GalleryEvent,
  },
  guards: {
    isValidSelectedPad: ({ event }) =>
      event.type === 'SELECT_PAD' && isValidPadId(event.padId),
    isDifferentPad: ({ context, event }) =>
      event.type === 'SELECT_PAD' &&
      isValidPadId(event.padId) &&
      event.padId !== context.activePadId,
    canTurnNext: ({ context }) => context.currentSheet < MAX_SHEET,
    canTurnPrev: ({ context }) => context.currentSheet > 1,
    isDifferentSheet: ({ context, event }) =>
      event.type === 'JUMP_SHEET' && clampSheet(event.sheet) !== context.currentSheet,
    hasPendingPad: ({ context }) => context.pendingPadId !== null,
    shouldReturnToShelfAfterClose: ({ context }) =>
      context.closeDestination === 'returnToShelf' || context.closeDestination === 'switchPad',
    isDeskFlipMode: ({ context }) => context.readingMode === 'deskFlip360',
  },
  actions: {
    setHoveredPad: assign({
      hoveredPadId: ({ event }) => (event.type === 'HOVER_PAD' ? event.padId : null),
    }),
    setHoveredTab: assign({
      hoveredTabIndex: ({ event }) => {
        if (event.type !== 'HOVER_TAB' || event.tabIndex === null) return null
        return clampSheet(event.tabIndex)
      },
    }),
    beginExtract: assign({
      activePadId: ({ event, context }) =>
        event.type === 'SELECT_PAD' ? event.padId : context.pendingPadId,
      pendingPadId: () => null,
      hoveredTabIndex: () => null,
      currentSheet: () => 1,
      targetSheet: () => 1,
      readingMode: () => 'spread180' as ReadingMode,
      closeDestination: () => 'inspect' as CloseDestination,
    }),
    queuePendingPad: assign({
      pendingPadId: ({ event }) => (event.type === 'SELECT_PAD' ? event.padId : null),
    }),
    prepareOpenSpread: assign({
      readingMode: () => 'spread180' as ReadingMode,
      currentSheet: ({ event, context }) => {
        if (event.type === 'OPEN_SPREAD' && typeof event.sheet === 'number') {
          return clampSheet(event.sheet)
        }
        if (event.type === 'OPEN_TAB') {
          return clampSheet(event.tabIndex)
        }
        return context.pendingSheet ?? context.currentSheet
      },
      targetSheet: ({ event, context }) => {
        if (event.type === 'OPEN_SPREAD' && typeof event.sheet === 'number') {
          return clampSheet(event.sheet)
        }
        if (event.type === 'OPEN_TAB') {
          return clampSheet(event.tabIndex)
        }
        return context.pendingSheet ?? context.currentSheet
      },
      pendingSheet: () => null,
      hoveredTabIndex: () => null,
    }),
    prepareDeskFlip: assign({
      readingMode: () => 'deskFlip360' as ReadingMode,
      currentSheet: ({ event, context }) =>
        event.type === 'ENTER_DESK_FLIP' && typeof event.sheet === 'number'
          ? clampSheet(event.sheet)
          : context.currentSheet,
      targetSheet: ({ event, context }) =>
        event.type === 'ENTER_DESK_FLIP' && typeof event.sheet === 'number'
          ? clampSheet(event.sheet)
          : context.currentSheet,
      hoveredTabIndex: () => null,
    }),
    prepareExitDeskFlipToSpread: assign({
      readingMode: () => 'spread180' as ReadingMode,
    }),
    prepareTurnNext: assign({
      targetSheet: ({ context }) => clampSheet(context.currentSheet + 1),
      turnDirection: () => 'forward' as TurnDirection,
    }),
    prepareTurnPrev: assign({
      targetSheet: ({ context }) => clampSheet(context.currentSheet - 1),
      turnDirection: () => 'backward' as TurnDirection,
    }),
    prepareJumpSheet: assign({
      targetSheet: ({ event, context }) =>
        event.type === 'JUMP_SHEET' ? clampSheet(event.sheet) : context.currentSheet,
      turnDirection: ({ event, context }) =>
        event.type === 'JUMP_SHEET' && clampSheet(event.sheet) < context.currentSheet
          ? ('backward' as TurnDirection)
          : ('forward' as TurnDirection),
    }),
    commitSheetTurn: assign({
      currentSheet: ({ context }) => context.targetSheet,
    }),
    setCloseToInspect: assign({
      closeDestination: () => 'inspect' as CloseDestination,
      pendingPadId: () => null,
    }),
    setCloseToShelf: assign({
      closeDestination: () => 'returnToShelf' as CloseDestination,
      pendingPadId: () => null,
    }),
    setCloseToSwitchPad: assign({
      closeDestination: () => 'switchPad' as CloseDestination,
      pendingPadId: ({ event }) => (event.type === 'SELECT_PAD' ? event.padId : null),
    }),
    clearActivePad: assign({
      activePadId: () => null,
      hoveredTabIndex: () => null,
      currentSheet: () => 1,
      targetSheet: () => 1,
      readingMode: () => 'spread180' as ReadingMode,
      closeDestination: () => 'inspect' as CloseDestination,
    }),
    applyForceJumpContext: assign({
      activePadId: ({ event, context }) => {
        if (event.type !== 'FORCE_JUMP_STATE') return context.activePadId
        if (event.state === 'SHELF_IDLE') return null
        if (isValidPadId(event.padId)) return event.padId
        return context.activePadId ?? FIELD_PADS[0].id
      },
      currentSheet: ({ event, context }) =>
        event.type === 'FORCE_JUMP_STATE' && typeof event.sheet === 'number'
          ? clampSheet(event.sheet)
          : context.currentSheet,
      targetSheet: ({ event, context }) =>
        event.type === 'FORCE_JUMP_STATE' && typeof event.sheet === 'number'
          ? clampSheet(event.sheet)
          : context.targetSheet,
      readingMode: ({ event }) =>
        event.type === 'FORCE_JUMP_STATE' &&
        (event.state === 'DESK_FLIP_ENTERING' || event.state === 'DESK_FLIP_READING')
          ? ('deskFlip360' as ReadingMode)
          : ('spread180' as ReadingMode),
      pendingPadId: () => null,
      pendingSheet: () => null,
      closeDestination: () => 'inspect' as CloseDestination,
    }),
  },
}).createMachine({
  id: 'lowkiiFieldGallery',
  initial: 'SHELF_IDLE',
  context: INITIAL_GALLERY_CONTEXT,
  on: {
    // Deterministic QA probe escape hatch (ONLY used by window.__SCENE_DEBUG__.jumpToState)
    FORCE_JUMP_STATE: [
      { guard: ({ event }) => event.state === 'SHELF_IDLE', target: '.SHELF_IDLE', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'PAD_EXTRACTING', target: '.PAD_EXTRACTING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'PAD_INSPECT', target: '.PAD_INSPECT', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'SPREAD_OPENING', target: '.SPREAD_OPENING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'SPREAD_READING', target: '.SPREAD_READING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'DESK_FLIP_ENTERING', target: '.DESK_FLIP_ENTERING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'DESK_FLIP_READING', target: '.DESK_FLIP_READING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'PAGE_TURNING', target: '.PAGE_TURNING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'SPREAD_CLOSING', target: '.SPREAD_CLOSING', actions: 'applyForceJumpContext' },
      { guard: ({ event }) => event.state === 'PAD_RETURNING', target: '.PAD_RETURNING', actions: 'applyForceJumpContext' },
    ],
  },
  states: {
    /** T0: 6 pads lined up on warm daylight gallery shelf */
    SHELF_IDLE: {
      on: {
        HOVER_PAD: { actions: 'setHoveredPad' },
        SELECT_PAD: {
          guard: 'isValidSelectedPad',
          target: 'PAD_EXTRACTING',
          actions: 'beginExtract',
        },
      },
    },

    /** T0 -> T1: Single-focus extraction in flight (mutex locked) */
    PAD_EXTRACTING: {
      on: {
        // Queue a different pad if user clicks mid-extract; completes cleanly after arrival
        SELECT_PAD: {
          guard: 'isDifferentPad',
          actions: 'queuePendingPad',
        },
        ANIMATION_DONE: [
          { guard: 'hasPendingPad', target: 'PAD_RETURNING' },
          { target: 'PAD_INSPECT' },
        ],
      },
    },

    /** T1: Single pad floating center-right with watercolor backdrop & interactive pop-out tabs */
    PAD_INSPECT: {
      on: {
        HOVER_TAB: { actions: 'setHoveredTab' },
        OPEN_SPREAD: {
          target: 'SPREAD_OPENING',
          actions: 'prepareOpenSpread',
        },
        OPEN_TAB: {
          target: 'SPREAD_OPENING',
          actions: 'prepareOpenSpread',
        },
        ENTER_DESK_FLIP: {
          target: 'DESK_FLIP_ENTERING',
          actions: 'prepareDeskFlip',
        },
        SELECT_PAD: {
          guard: 'isDifferentPad',
          target: 'PAD_RETURNING',
          actions: 'queuePendingPad',
        },
        RETURN_TO_SHELF: {
          target: 'PAD_RETURNING',
        },
      },
    },

    /** T1 -> T2: 180° twin-ring tabletop spread opening animation lock */
    SPREAD_OPENING: {
      on: {
        ANIMATION_DONE: { target: 'SPREAD_READING' },
      },
    },

    /** T2: 180° flat tabletop reading mode */
    SPREAD_READING: {
      on: {
        HOVER_TAB: { actions: 'setHoveredTab' },
        TURN_NEXT: {
          guard: 'canTurnNext',
          target: 'PAGE_TURNING',
          actions: 'prepareTurnNext',
        },
        TURN_PREV: {
          guard: 'canTurnPrev',
          target: 'PAGE_TURNING',
          actions: 'prepareTurnPrev',
        },
        JUMP_SHEET: {
          guard: 'isDifferentSheet',
          target: 'PAGE_TURNING',
          actions: 'prepareJumpSheet',
        },
        ENTER_DESK_FLIP: {
          target: 'DESK_FLIP_ENTERING',
          actions: 'prepareDeskFlip',
        },
        CLOSE_SPREAD: {
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToInspect',
        },
        RETURN_TO_SHELF: {
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToShelf',
        },
        SELECT_PAD: {
          guard: 'isDifferentPad',
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToSwitchPad',
        },
      },
    },

    /** T2/T1 -> T3: 360° cover fold-back into standing desk easel animation lock */
    DESK_FLIP_ENTERING: {
      on: {
        ANIMATION_DONE: { target: 'DESK_FLIP_READING' },
      },
    },

    /** T3: 360° single-sheet standing desk easel / mobile portrait reading mode */
    DESK_FLIP_READING: {
      on: {
        HOVER_TAB: { actions: 'setHoveredTab' },
        TURN_NEXT: {
          guard: 'canTurnNext',
          target: 'PAGE_TURNING',
          actions: 'prepareTurnNext',
        },
        TURN_PREV: {
          guard: 'canTurnPrev',
          target: 'PAGE_TURNING',
          actions: 'prepareTurnPrev',
        },
        JUMP_SHEET: {
          guard: 'isDifferentSheet',
          target: 'PAGE_TURNING',
          actions: 'prepareJumpSheet',
        },
        EXIT_DESK_FLIP: {
          target: 'SPREAD_OPENING',
          actions: 'prepareExitDeskFlipToSpread',
        },
        CLOSE_SPREAD: {
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToInspect',
        },
        RETURN_TO_SHELF: {
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToShelf',
        },
        SELECT_PAD: {
          guard: 'isDifferentPad',
          target: 'SPREAD_CLOSING',
          actions: 'setCloseToSwitchPad',
        },
      },
    },

    /** Mid-curl sheet turn mutex lock (blocks rapid double-flips; supports queued switchPad) */
    PAGE_TURNING: {
      on: {
        SELECT_PAD: {
          guard: 'isDifferentPad',
          actions: 'setCloseToSwitchPad',
        },
        ANIMATION_DONE: [
          {
            guard: 'hasPendingPad',
            target: 'SPREAD_CLOSING',
            actions: 'commitSheetTurn',
          },
          {
            guard: 'isDeskFlipMode',
            target: 'DESK_FLIP_READING',
            actions: 'commitSheetTurn',
          },
          {
            target: 'SPREAD_READING',
            actions: 'commitSheetTurn',
          },
        ],
      },
    },

    /** Smoothly closes cover back from 180° spread or 360° desk easel */
    SPREAD_CLOSING: {
      on: {
        ANIMATION_DONE: [
          {
            guard: 'shouldReturnToShelfAfterClose',
            target: 'PAD_RETURNING',
          },
          {
            target: 'PAD_INSPECT',
          },
        ],
      },
    },

    /** Smoothly slides pad back into its shelf slot (chains straight into next pad if queued!) */
    PAD_RETURNING: {
      on: {
        ANIMATION_DONE: [
          {
            guard: 'hasPendingPad',
            target: 'PAD_EXTRACTING',
            actions: 'beginExtract',
          },
          {
            target: 'SHELF_IDLE',
            actions: 'clearActivePad',
          },
        ],
      },
    },
  },
})
