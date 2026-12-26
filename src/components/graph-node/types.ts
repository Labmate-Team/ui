import type { WorkStatus } from '../status-chip/types'

/** Node kinds of the progress graph (LabMate §8). */
export type GraphNodeKind = 'start' | 'task' | 'goal' | 'milestone' | 'project-goal'
/** §9 — the statuses a milestone may take (adds the locked / ready pre-states). */
export type MilestoneStatus = 'locked' | 'ready' | 'not-started' | 'ongoing' | 'completed' | 'halted'
/** §9 — the statuses the project goal may take. */
export type ProjectGoalStatus = 'not-started' | 'ongoing' | 'completed' | 'halted'
/** §10.4 — task priority; it only lights an ONGOING task. */
export type TaskPriority = 'p1' | 'p2' | 'p3'
export type { WorkStatus }

/**
 * How a node is drawn. `default`: the full-size shape with its label underneath (§8). `sheet`: the form used on a
 * level's sheet in the labmate panel — the label in a box on the LEFT (172px, or `--graph-label-width` from the host) of a smaller shape (task 36, goal 60,
 * milestone 72 without its ring, project goal 104, Start 40), two title lines at most, then the host's meta line.
 */
export const GRAPH_NODE_VARIANTS = ['default', 'sheet'] as const
export type GraphNodeVariant = typeof GRAPH_NODE_VARIANTS[number]
/**
 * The outline form of a node, for a graph that is not the live one (a plan's draft, a past version): the shape's
 * outline alone over a hollow fill, its facet seams as thin ribs — no status planes, status glyph, progress (goal
 * facets, chalice liquid, countdown ring, lock pips), chip or light. `solid` is a node that exists in what is drawn,
 * `dashed` one that does not exist yet. Without it a node is drawn as usual.
 */
export const GRAPH_NODE_OUTLINES = ['solid', 'dashed'] as const
export type GraphNodeOutline = typeof GRAPH_NODE_OUTLINES[number]
/** The ink of the outline form: `default` is the node edge (Ink; Paper in dark), `muted` is Ash (a node drawn as gone). */
export const GRAPH_NODE_OUTLINE_TONES = ['default', 'muted'] as const
export type GraphNodeOutlineTone = typeof GRAPH_NODE_OUTLINE_TONES[number]
/** The drawn box of each shape in the sheet form (px); hosts centre a node on its shape with these. `mark` is the Start of a level. */
export const SHEET_NODE_BOX = { start: 40, mark: 30, task: 36, goal: 60, milestone: 72, projectGoal: { w: 92, h: 104 } } as const

export const STATUS_NAME: Record<WorkStatus | 'locked' | 'ready', string> = {
  'not-started': 'Not started',
  'ongoing': 'Ongoing',
  'paused': 'Paused',
  'completed': 'Completed',
  'failed': 'Failed',
  'halted': 'Halted',
  'locked': 'Locked',
  'ready': 'Ready to unlock',
}

/**
 * Words the node components draw (chips under milestones and the project goal). Hosts in another
 * language call `setGraphNodeText` once at startup; status names go through `STATUS_NAME` the same way.
 */
export const NODE_TEXT = {
  locked: (done: number, total: number) => `LOCKED · ${done}/${total} GOALS`,
  ready: 'READY TO UNLOCK',
  delivered: 'DELIVERED',
  halted: 'HALTED',
  daysLeft: (n: number) => `${n} DAYS LEFT`,
  goalMet: 'PROJECT GOAL MET',
  exploration: 'Exploration',
  pruned: 'Pruned',
  promoted: 'Promoted',
}

/** Override node words and status names (host i18n). Call before the first render. */
export function setGraphNodeText(text: Partial<typeof NODE_TEXT>, statusNames: Partial<typeof STATUS_NAME> = {}): void {
  Object.assign(NODE_TEXT, text)
  Object.assign(STATUS_NAME, statusNames)
}
