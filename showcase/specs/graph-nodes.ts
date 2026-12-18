import type { Component } from 'vue'
import type { ComponentSpec, ControlSpec, ExampleSpec, SpecState } from '../lib/spec'
import { h } from 'vue'
import { GoalNode, GRAPH_NODE_OUTLINE_TONES, GRAPH_NODE_OUTLINES, GRAPH_NODE_VARIANTS, MilestoneNode, NodeGlyph, ProjectGoalNode, StartNode, TaskNode } from '#/components/graph-node'
import { WORK_STATUSES } from '#/components/status-chip'

const MILESTONE_STATUSES = ['locked', 'ready', 'not-started', 'ongoing', 'completed', 'halted'] as const
const PROJECT_STATUSES = ['not-started', 'ongoing', 'completed', 'halted'] as const

// The outline form is the same two knobs on all five nodes.
const OUTLINE_CONTROLS: ControlSpec[] = [
  { kind: 'enum', key: 'outline', label: 'Outline', options: ['none', ...GRAPH_NODE_OUTLINES], default: 'none', display: 'segmented' },
  { kind: 'enum', key: 'outlineTone', label: 'Outline tone', options: GRAPH_NODE_OUTLINE_TONES, default: 'default', display: 'segmented', when: state => state.outline !== 'none' },
]
const outlineProps = (state: SpecState) => ({
  outline: state.outline === 'none' ? undefined : state.outline as never,
  outlineTone: state.outlineTone as never,
})
// One section per node page: solid and dashed in both forms, then the muted tone on a sheet.
function outlineExample(node: Component, props: Record<string, unknown>): ExampleSpec {
  return {
    name: 'Outline only',
    nameZh: '只画轮廓',
    note: 'A graph that is not the live one: solid exists in it, dashed does not yet, muted is gone. No status, glyph or progress.',
    noteZh: '不是现在的图时: 实线是那张图里有的, 虚线是还没有的, muted 是去掉的。不画状态、字形与进度。',
    render: () => [
      h(node, { ...props, outline: 'solid' }),
      h(node, { ...props, outline: 'dashed' }),
      h(node, { ...props, variant: 'sheet', outline: 'solid' }),
      h(node, { ...props, variant: 'sheet', outline: 'dashed' }),
      h(node, { ...props, variant: 'sheet', outline: 'solid', outlineTone: 'muted' }),
    ],
  }
}

export const startNodeSpec: ComponentSpec = {
  id: 'start-node',
  name: 'StartNode',
  description: 'Where the project begins: a right-pointing triangle of Ink planes with one Pulse plane, 72px. Exactly one; no status.',
  descriptionZh: '项目起点:由墨色面组成、带一个 Pulse 面的右指三角形,72px。唯一,没有状态。',
  controls: [
    { kind: 'string', key: 'label', label: 'Label', default: 'Start' },
    { kind: 'string', key: 'meta', label: 'Meta', default: 'KICKOFF · SEP 02' },
    { kind: 'boolean', key: 'showLabel', label: 'Show label', default: true },
    { kind: 'enum', key: 'variant', label: 'Variant', options: GRAPH_NODE_VARIANTS, default: 'default', display: 'segmented' },
    { kind: 'boolean', key: 'level', label: 'Start of a level', default: false },
    ...OUTLINE_CONTROLS,
  ],
  examples: [
    {
      name: 'On a sheet',
      nameZh: '纸上的样子',
      note: 'The sheet variant puts the label on the left at 40px; `level` is the smaller mark at the bottom of an inner sheet.',
      render: () => [h(StartNode, { variant: 'sheet', label: 'Start', meta: 'KICKOFF' }), h(StartNode, { variant: 'sheet', level: true, label: 'Start', meta: 'OPEN · NOV 03' })],
    },
    outlineExample(StartNode, { label: 'Start', meta: 'KICKOFF' }),
  ],
  render: state => h(StartNode, { label: String(state.label), meta: String(state.meta), showLabel: Boolean(state.showLabel), variant: state.variant as never, level: Boolean(state.level), ...outlineProps(state) }),
}

export const taskNodeSpec: ComponentSpec = {
  id: 'task-node',
  name: 'TaskNode',
  description: 'One unit of work: a four-facet diamond in its status planes, 56px. Priority lights it only while ongoing.',
  descriptionZh: '一个工作单元:按状态着色的四面菱形,56px。优先级只在进行中时点亮光晕。',
  controls: [
    { kind: 'enum', key: 'status', label: 'Status', options: WORK_STATUSES, default: 'ongoing' },
    { kind: 'enum', key: 'priority', label: 'Priority', options: ['none', 'p1', 'p2', 'p3'], default: 'p1', display: 'segmented' },
    { kind: 'enum', key: 'variant', label: 'Variant', options: GRAPH_NODE_VARIANTS, default: 'default', display: 'segmented' },
    { kind: 'boolean', key: 'inside', label: 'Has an inside', default: false },
    { kind: 'boolean', key: 'lit', label: 'Traced', default: false },
    { kind: 'string', key: 'label', label: 'Label', default: 'Draft intro section' },
    { kind: 'string', key: 'code', label: 'Code', default: 'LAB-201' },
    ...OUTLINE_CONTROLS,
  ],
  examples: [
    {
      name: 'Every status',
      nameZh: '全部状态',
      render: () => WORK_STATUSES.map(status => h(TaskNode, { status, label: 'Run baseline', code: 'LAB-204' })),
    },
    {
      name: 'Light = priority',
      nameZh: '光 = 优先级',
      note: 'Only ongoing tasks are lit: P1 brightest, P3 a faint inner ring.',
      render: () => (['p1', 'p2', 'p3'] as const).map(priority => h(TaskNode, { status: 'ongoing', priority, label: priority.toUpperCase(), code: 'LAB-210' })),
    },
    {
      name: 'On a sheet',
      nameZh: '纸上的样子',
      note: 'Label on the left in a fixed box, two lines at most, 36px; `inside` adds the stacked-layers badge; `meta` replaces the code line.',
      render: () => [
        h(TaskNode, { variant: 'sheet', status: 'ongoing', priority: 'p1', label: 'Run the baseline on every split', meta: 'LAB-204 · ONGOING' }),
        h(TaskNode, { variant: 'sheet', status: 'not-started', inside: true, label: 'A task that holds other tasks and has a long title that wraps and is cut', meta: 'LAB-205 · NOT STARTED' }),
      ],
    },
    outlineExample(TaskNode, { label: 'Run baseline', code: 'LAB-204' }),
  ],
  render: state => h(TaskNode, {
    status: state.status as never,
    priority: state.priority === 'none' ? undefined : state.priority as never,
    variant: state.variant as never,
    inside: Boolean(state.inside),
    lit: Boolean(state.lit),
    label: String(state.label),
    code: String(state.code),
    ...outlineProps(state),
  }),
}

export const goalNodeSpec: ComponentSpec = {
  id: 'goal-node',
  name: 'GoalNode',
  description: 'A research question or aim: a five-facet pentagon, 104px. Facets light clockwise from the top as sub-items complete.',
  descriptionZh: '一个研究问题或目标:五面五边形,104px。子项完成时,各面从顶部顺时针点亮。',
  controls: [
    { kind: 'enum', key: 'status', label: 'Status', options: WORK_STATUSES, default: 'ongoing' },
    { kind: 'number', key: 'done', label: 'Done', default: 3, min: 0, max: 50 },
    { kind: 'number', key: 'total', label: 'Total', default: 5, min: 1, max: 50 },
    { kind: 'enum', key: 'variant', label: 'Variant', options: GRAPH_NODE_VARIANTS, default: 'default', display: 'segmented' },
    { kind: 'boolean', key: 'inside', label: 'Has an inside', default: false },
    { kind: 'string', key: 'label', label: 'Label', default: 'RQ1 · Which factors drive the effect?' },
    ...OUTLINE_CONTROLS,
  ],
  examples: [
    {
      name: 'Shape is progress',
      nameZh: '形状即进度',
      render: () => [0, 1, 2, 3, 4, 5].map(done => h(GoalNode, { status: done === 0 ? 'not-started' : done === 5 ? 'completed' : 'ongoing', done, total: 5, label: `${done} of 5` })),
    },
    {
      name: 'Every status',
      nameZh: '全部状态',
      render: () => WORK_STATUSES.map(status => h(GoalNode, { status, done: 3, total: 5, label: 'RQ2' })),
    },
    {
      name: 'On a sheet',
      nameZh: '纸上的样子',
      render: () => [h(GoalNode, { variant: 'sheet', inside: true, status: 'ongoing', done: 3, total: 7, label: 'RQ1 · Which factors drive the effect?', meta: '3/7 · ONGOING' })],
    },
    outlineExample(GoalNode, { label: 'RQ2', meta: '5 TASKS INSIDE' }),
  ],
  render: state => h(GoalNode, {
    status: state.status as never,
    done: Number(state.done),
    total: Number(state.total),
    variant: state.variant as never,
    inside: Boolean(state.inside),
    label: String(state.label),
    ...outlineProps(state),
  }),
}

export const milestoneNodeSpec: ComponentSpec = {
  id: 'milestone-node',
  name: 'MilestoneNode',
  description: 'A goal set from outside — submit the paper, give the talk. A cut gem in a 24-segment ring that drains toward the deadline.',
  descriptionZh: '外部设定的目标——投稿、报告。24 段倒计时环中的切面宝石,随截止日期逐段流失。',
  controls: [
    { kind: 'enum', key: 'status', label: 'Status', options: MILESTONE_STATUSES, default: 'locked' },
    { kind: 'number', key: 'daysLeft', label: 'Days left', default: 22, min: 0, max: 365 },
    { kind: 'number', key: 'totalDays', label: 'Total days', default: 30, min: 1, max: 365 },
    { kind: 'number', key: 'reqDone', label: 'Req. done', default: 2, min: 0, max: 12 },
    { kind: 'number', key: 'reqTotal', label: 'Req. total', default: 3, min: 0, max: 12 },
    { kind: 'boolean', key: 'ring', label: 'Ring', default: true },
    { kind: 'enum', key: 'variant', label: 'Variant', options: GRAPH_NODE_VARIANTS, default: 'default', display: 'segmented' },

    { kind: 'string', key: 'label', label: 'Label', default: 'Submit paper' },
    { kind: 'string', key: 'due', label: 'Due', default: 'DUE NOV 14' },
    ...OUTLINE_CONTROLS,
  ],
  examples: [
    {
      name: 'Lifecycle',
      nameZh: '生命周期',
      note: 'Locked until its requirements complete, then ready; ≤ 7 days left turns the ring Spark.',
      render: () => [
        h(MilestoneNode, { status: 'locked', label: 'Submit paper', due: 'DUE NOV 14', daysLeft: 22, reqDone: 2, reqTotal: 3 }),
        h(MilestoneNode, { status: 'ready', label: 'Submit paper', due: 'DUE NOV 14', daysLeft: 12, reqDone: 3, reqTotal: 3 }),
        h(MilestoneNode, { status: 'ongoing', label: 'Submit paper', due: 'DUE NOV 14', daysLeft: 5 }),
        h(MilestoneNode, { status: 'completed', label: 'Submit paper', due: 'DUE NOV 14' }),
      ],
    },
    {
      name: 'On a sheet',
      nameZh: '纸上的样子',
      note: 'The gem alone at 72px: no ring, chip or pips; the host writes date, days left and requirements into `meta`.',
      render: () => [
        h(MilestoneNode, { variant: 'sheet', status: 'locked', label: 'Submit paper', meta: 'NOV 14 · 22 DAYS · 2/3 · LOCKED' }),
        h(MilestoneNode, { variant: 'sheet', status: 'ready', label: 'Submit paper', meta: 'NOV 14 · 12 DAYS · READY' }),
        h(MilestoneNode, { variant: 'sheet', status: 'completed', label: 'Submit paper', meta: 'NOV 14 · DELIVERED' }),
      ],
    },
    outlineExample(MilestoneNode, { label: 'Submit paper', due: 'DUE NOV 14', meta: 'NOV 14' }),
  ],
  render: state => h(MilestoneNode, {
    status: state.status as never,
    daysLeft: Number(state.daysLeft),
    totalDays: Number(state.totalDays),
    reqDone: Number(state.reqDone),
    reqTotal: Number(state.reqTotal),
    ring: Boolean(state.ring),
    variant: state.variant as never,
    label: String(state.label),
    due: String(state.due),
    ...outlineProps(state),
  }),
}

export const projectGoalNodeSpec: ComponentSpec = {
  id: 'project-goal-node',
  name: 'ProjectGoalNode',
  description: 'The one thing the whole project is for: a faceted chalice that fills with liquid in its status colour as goals complete.',
  descriptionZh: '整个项目唯一的目的:切面圣杯,随目标完成注入状态色的液体。',
  controls: [
    { kind: 'enum', key: 'status', label: 'Status', options: PROJECT_STATUSES, default: 'ongoing', display: 'segmented' },
    { kind: 'number', key: 'done', label: 'Done', default: 2, min: 0, max: 50 },
    { kind: 'number', key: 'total', label: 'Total', default: 5, min: 1, max: 50 },
    { kind: 'enum', key: 'variant', label: 'Variant', options: GRAPH_NODE_VARIANTS, default: 'default', display: 'segmented' },
    { kind: 'string', key: 'label', label: 'Label', default: 'Map the drivers of the effect' },
    ...OUTLINE_CONTROLS,
  ],
  examples: [
    {
      name: 'Every status',
      nameZh: '全部状态',
      render: () => PROJECT_STATUSES.map(status => h(ProjectGoalNode, { status, done: 2, total: 5, label: 'Project aim' })),
    },
    {
      name: 'On a sheet',
      nameZh: '纸上的样子',
      render: () => [h(ProjectGoalNode, { variant: 'sheet', status: 'ongoing', done: 2, total: 5, label: 'Map the drivers of the effect', meta: 'PROJECT GOAL · 2/5 GOALS' })],
    },
    outlineExample(ProjectGoalNode, { label: 'Project aim', meta: 'PROJECT GOAL' }),
  ],
  render: state => h(ProjectGoalNode, {
    status: state.status as never,
    done: Number(state.done),
    total: Number(state.total),
    variant: state.variant as never,
    label: String(state.label),
    ...outlineProps(state),
  }),
}

const GLYPH_KINDS = ['start', 'task', 'goal', 'milestone', 'project-goal'] as const
// The statuses each kind may take (§9); Start has none.
const GLYPH_STATUSES: Record<typeof GLYPH_KINDS[number], readonly string[]> = {
  'start': ['not-started'],
  'task': WORK_STATUSES,
  'goal': WORK_STATUSES,
  'milestone': MILESTONE_STATUSES,
  'project-goal': PROJECT_STATUSES,
}

export const nodeGlyphSpec: ComponentSpec = {
  id: 'node-glyph',
  name: 'NodeGlyph',
  description: 'A node drawn small (24 or 32px) for a row of text: its own shape and facets in its status planes, with the status glyph.',
  descriptionZh: '画小的节点 (24 或 32px), 放在一行文字里: 节点自己的形状与面, 按状态着色, 带状态字形。',
  controls: [
    { kind: 'enum', key: 'kind', label: 'Kind', options: GLYPH_KINDS, default: 'task' },
    { kind: 'enum', key: 'status', label: 'Status', options: [...MILESTONE_STATUSES, 'paused', 'failed'], default: 'ongoing' },
    { kind: 'enum', key: 'size', label: 'Size', options: ['24', '32'], default: '32', display: 'segmented' },
  ],
  examples: [
    {
      name: 'Every kind and status',
      nameZh: '每种节点与状态',
      note: 'Shapes and planes come from the node components\' own geometry; a goal without `done` / `total` lights all five facets.',
      noteZh: '形状与面取自节点组件自己的几何; 不给 `done` / `total` 的 goal 五个面都亮。',
      render: () => h('div', { class: 'flex flex-col gap-3' }, GLYPH_KINDS.map(kind =>
        h('div', { class: 'flex items-center gap-4' }, [
          h('span', { class: 'w-24 text-data text-subtle-foreground' }, kind),
          ...GLYPH_STATUSES[kind].flatMap(status => [
            h(NodeGlyph, { kind, status: status as never, size: 24, label: `${kind}, ${status}` }),
            h(NodeGlyph, { kind, status: status as never, size: 32, label: `${kind}, ${status}` }),
          ]),
        ]))),
    },
    {
      name: 'Goal progress',
      nameZh: 'goal 的进度',
      note: '`done` of `total` facets lit, clockwise from the top (§8.4).',
      noteZh: '亮 `done` / `total` 个面, 从顶上起顺时针 (§8.4)。',
      render: () => [0, 1, 2, 3, 4, 5].map(done => h(NodeGlyph, { kind: 'goal', status: 'ongoing', size: 32, done, total: 5 })),
    },
  ],
  render: state => h(NodeGlyph, { kind: state.kind as never, status: state.status as never, size: Number(state.size) as never, label: `${state.kind}, ${state.status}` }),
}
