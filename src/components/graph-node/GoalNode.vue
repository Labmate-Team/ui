<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { GraphNodeOutline, GraphNodeOutlineTone, GraphNodeVariant, WorkStatus } from './types'
import { computed } from 'vue'
import { cn } from '#/lib/utils'
import { goalFacetFills } from './facets'
import { GOAL_GEOMETRY } from './geometry'
import { STATUS_GLYPH, statusPlanes } from '../status-chip/glyphs'
import InsideBadge from './InsideBadge.vue'
import NodeLabel from './NodeLabel.vue'
import NodeOutline from './NodeOutline.vue'
import { STATUS_NAME } from './types'

// Goal node (§8.4): a pentagon of five facets around an inner core that holds
// the glyph, 104px. The facets light up clockwise from the top as sub-items
// complete — the shape is its progress bar. A goal with sub-items rolls its
// status up (§9.1); pass the rolled-up status here. `variant="sheet"` is the 60px form with the label on the left;
// `inside` marks a goal that holds other nodes. `outline` draws the pentagon's outline alone (see
// `GRAPH_NODE_OUTLINES`): no status, glyph or lit facets, and the meta line is `meta` only (no progress line).
const props = withDefaults(defineProps<{
  status?: WorkStatus
  label: string
  done?: number
  total?: number
  /** Overrides the default `done/total TASKS · STATUS` meta line. */
  meta?: string
  variant?: GraphNodeVariant
  /** Holds other nodes: draws the stacked-layers badge. */
  inside?: boolean
  showLabel?: boolean
  /** Draw the outline alone, solid or dashed: no status planes, glyph or progress (see `GRAPH_NODE_OUTLINES`). */
  outline?: GraphNodeOutline
  /** The outline's ink (only with `outline`): `muted` draws it Ash. */
  outlineTone?: GraphNodeOutlineTone
  class?: HTMLAttributes['class']
}>(), { status: 'ongoing', done: 0, total: 1, showLabel: true, variant: 'default', outlineTone: 'default' })

const c = computed(() => statusPlanes(props.status))
const glyph = computed(() => STATUS_GLYPH[props.status])
const total = computed(() => Math.max(1, props.total))
const done = computed(() => Math.min(total.value, Math.max(0, props.done)))
const facets = computed(() => goalFacetFills(c.value, props.status, done.value, total.value))
const dark = computed(() => props.status === 'halted')
const ink = computed(() => (dark.value ? 'var(--paper)' : 'var(--ink)'))
const sheet = computed(() => props.variant === 'sheet')
const px = computed(() => sheet.value ? 60 : 104)
const metaLine = computed(() => props.meta ?? (props.outline ? undefined : `${done.value}/${total.value} TASKS · ${STATUS_NAME[props.status].toUpperCase()}`))
const name = computed(() => props.outline ? 'Goal' : `Goal, ${STATUS_NAME[props.status]}, ${done.value} of ${total.value} tasks`)
</script>

<template>
  <div
    data-slot="graph-node"
    data-kind="goal"
    :data-status="outline ? undefined : status"
    :data-variant="variant"
    :data-outline="outline"
    :class="cn('inline-flex items-center text-foreground', sheet ? 'flex-row gap-3' : 'w-45 flex-col gap-2.5 pt-1', props.class)"
  >
    <NodeLabel v-if="sheet && showLabel" side="left" :title="label" :meta="metaLine" weight="goal"><slot /></NodeLabel>
    <span class="relative inline-flex shrink-0">
    <svg
      viewBox="0 0 104 104"
      :width="px"
      :height="px"
      class="shrink-0"
      :overflow="outline ? 'visible' : undefined"
      role="img"
      :aria-label="name"
    >
      <NodeOutline
        v-if="outline"
        :outline="GOAL_GEOMETRY.outline"
        :ribs="GOAL_GEOMETRY.ribs"
        :core="GOAL_GEOMETRY.inner"
        :stroke="outline"
        :tone="outlineTone"
        :scale="104 / px"
      />
      <template v-else>
        <g stroke="var(--ink)" stroke-opacity="0.18" stroke-width="1" stroke-linejoin="miter">
          <polygon v-for="(points, i) in GOAL_GEOMETRY.facets" :key="i" :points="points" :fill="facets[i]" />
        </g>
        <polygon :points="GOAL_GEOMETRY.outline" fill="none" stroke="var(--node-edge)" stroke-width="2" stroke-linejoin="miter" />
        <polygon
          :points="GOAL_GEOMETRY.inner"
          :fill="dark ? 'var(--ink)' : 'var(--paper)'"
          stroke="var(--ink)"
          stroke-width="1.5"
          stroke-linejoin="miter"
        />
        <g v-if="glyph.d" transform="translate(43 46) scale(0.75)">
          <path :d="glyph.d" :fill="glyph.fill ? ink : 'none'" :stroke="ink" stroke-width="2.6" stroke-linejoin="miter" stroke-linecap="square" />
        </g>
      </template>
    </svg>
      <InsideBadge v-if="inside" :size="px" />
    </span>
    <NodeLabel v-if="!sheet && showLabel" :title="label" :meta="metaLine" weight="goal"><slot /></NodeLabel>
  </div>
</template>
