<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { GraphNodeOutline, GraphNodeOutlineTone, GraphNodeVariant, ProjectGoalStatus } from './types'
import { computed } from 'vue'
import { cn } from '#/lib/utils'
import { chaliceLiquid, PROJECT_GOAL_BOWL_FILLS, PROJECT_GOAL_STAND_TONES } from './facets'
import { PROJECT_GOAL_GEOMETRY } from './geometry'
import { STATUS_GLYPH, statusPlanes } from '../status-chip/glyphs'
import NodeLabel from './NodeLabel.vue'
import NodeOutline from './NodeOutline.vue'
import { NODE_TEXT, STATUS_NAME } from './types'

// Project goal node (§8.7): a faceted chalice, the one thing the whole project
// is for. It fills with liquid in its status colour; the level is the share of
// its goals that are complete, and the surface is an Ink line. Exactly one per
// project. `variant="sheet"` is the chalice at 104px with the label on the left and no chip; the host writes `meta`.
// `outline` draws the chalice's silhouette alone (see `GRAPH_NODE_OUTLINES`): no liquid, stand planes, glyph or chip,
// and in both variants the meta line is `meta` only (no progress line).
const props = withDefaults(defineProps<{
  status?: ProjectGoalStatus
  label: string
  /** Render just the icon when the host owns the label placement. */
  showLabel?: boolean
  done?: number
  total?: number
  variant?: GraphNodeVariant
  /** The meta line of the sheet form (default: `done/total GOALS · n%`), and of both forms with `outline` (default: none). */
  meta?: string
  /** Draw the outline alone, solid or dashed: no status planes, liquid, glyph or chip (see `GRAPH_NODE_OUTLINES`). */
  outline?: GraphNodeOutline
  /** The outline's ink (only with `outline`): `muted` draws it Ash. */
  outlineTone?: GraphNodeOutlineTone
  class?: HTMLAttributes['class']
}>(), { status: 'ongoing', done: 0, total: 1, variant: 'default', showLabel: true, outlineTone: 'default' })

const sheet = computed(() => props.variant === 'sheet')
// Sheet form: the 220 × 248 drawing scaled to 104px tall (92px wide).
const SHEET_SHRINK = 0.4194
const SHEET_SCALE = { position: 'absolute', left: '0', top: '0', scale: `${SHEET_SHRINK}`, transformOrigin: 'top left' } as const
// Grid units (240 wide) per screen pixel where the chalice is drawn: 220px wide, shrunk again on a sheet.
const outlineScale = computed(() => (240 / 220) / (sheet.value ? SHEET_SHRINK : 1))

const c = computed(() => statusPlanes(props.status))
const glyph = computed(() => STATUS_GLYPH[props.status])
const total = computed(() => Math.max(1, props.total))
const done = computed(() => {
  if (props.status === 'completed') return total.value
  if (props.status === 'not-started') return 0
  return Math.min(total.value, Math.max(0, props.done))
})
const p = computed(() => done.value / total.value)

const liquid = computed(() => chaliceLiquid(p.value))
const dark = computed(() => props.status === 'halted')
const ink = computed(() => (dark.value ? 'var(--paper)' : 'var(--ink)'))
const progressLine = computed(() => `${done.value}/${total.value} GOALS · ${Math.round(p.value * 100)}%`)
const sheetMeta = computed(() => props.outline ? props.meta : props.meta ?? progressLine.value)
const name = computed(() => props.outline ? 'Project goal' : `Project goal, ${STATUS_NAME[props.status]}, ${done.value} of ${total.value} goals`)
const chip = computed(() => ({
  text: props.status === 'completed' ? NODE_TEXT.goalMet : STATUS_NAME[props.status].toUpperCase(),
  bg: props.status === 'not-started' ? 'var(--paper)' : c.value.b,
  fg: dark.value ? 'var(--paper)' : 'var(--ink)',
}))
</script>

<template>
  <div
    data-slot="graph-node"
    data-kind="project-goal"
    :data-status="outline ? undefined : status"
    :data-variant="variant"
    :data-outline="outline"
    :class="cn('inline-flex items-center text-foreground', sheet ? 'flex-row gap-3' : 'w-55 flex-col gap-2.5 pt-1', props.class)"
  >
    <NodeLabel v-if="sheet && showLabel" side="left" :title="label" :meta="sheetMeta" weight="project"><slot /></NodeLabel>
    <div :class="sheet ? 'relative h-26 w-23 shrink-0 overflow-hidden' : 'contents'">
    <div class="relative h-62 w-55 shrink-0" :style="sheet ? SHEET_SCALE : undefined">
      <svg
        viewBox="0 0 240 270"
        width="220"
        height="248"
        :overflow="outline ? 'visible' : undefined"
        role="img"
        :aria-label="name"
      >
        <NodeOutline
          v-if="outline"
          :outline="PROJECT_GOAL_GEOMETRY.silhouette"
          :ribs="PROJECT_GOAL_GEOMETRY.ribs"
          :stroke="outline"
          :tone="outlineTone"
          :scale="outlineScale"
        />
        <template v-else>
          <g stroke="var(--ink)" stroke-opacity="0.18" stroke-width="1" stroke-linejoin="miter">
            <polygon v-for="(points, i) in PROJECT_GOAL_GEOMETRY.facets" :key="i" :points="points" :fill="PROJECT_GOAL_BOWL_FILLS[i]" />
          </g>
          <template v-if="p > 0">
            <g stroke="var(--ink)" stroke-opacity="0.18" stroke-width="1" stroke-linejoin="miter">
              <polygon :points="liquid.body" :fill="c.b" />
              <polygon :points="liquid.facetL" :fill="c.l" />
              <polygon :points="liquid.facetR" :fill="c.d" />
            </g>
            <line :x1="liquid.xl" :y1="liquid.yl" :x2="liquid.xr" :y2="liquid.yl" stroke="var(--ink)" stroke-width="1.5" />
          </template>
          <polygon :points="PROJECT_GOAL_GEOMETRY.outline" fill="none" stroke="var(--node-edge)" stroke-width="2.5" stroke-linejoin="miter" />
          <g stroke="var(--node-edge)" stroke-width="1.5" stroke-linejoin="miter">
            <polygon v-for="(points, i) in PROJECT_GOAL_GEOMETRY.stand" :key="i" :points="points" :fill="c[PROJECT_GOAL_STAND_TONES[i]!]" />
          </g>
        </template>
      </svg>
      <span
        v-if="glyph.d && !outline"
        class="absolute top-[190px] left-[97px] flex size-6.5 items-center justify-center border-(length:--stroke) border-[color:var(--ink)]"
        :style="{ backgroundColor: dark ? 'var(--ink)' : 'var(--paper)' }"
      >
        <svg viewBox="0 0 24 24" class="size-4" aria-hidden="true">
          <path :d="glyph.d" :fill="glyph.fill ? ink : 'none'" :stroke="ink" stroke-width="2.6" stroke-linejoin="miter" stroke-linecap="square" />
        </svg>
      </span>
    </div>
    </div>
    <div v-if="!sheet" class="flex max-w-full flex-col items-center gap-1.5">
      <NodeLabel v-if="showLabel" :title="label" :meta="outline ? meta : progressLine" weight="project"><slot /></NodeLabel>
      <span
        v-if="!outline"
        data-slot="graph-node-chip"
        class="inline-flex h-6 items-center border-(length:--stroke) border-[color:var(--ink)] px-2 font-mono text-[0.625rem] font-medium tracking-[0.08em]"
        :style="{ backgroundColor: chip.bg, color: chip.fg }"
      >{{ chip.text }}</span>
    </div>
  </div>
</template>
