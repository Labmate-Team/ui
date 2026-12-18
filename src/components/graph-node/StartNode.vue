<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { GraphNodeOutline, GraphNodeOutlineTone, GraphNodeVariant } from './types'
import { computed } from 'vue'
import { cn } from '#/lib/utils'
import { START_FACET_FILLS } from './facets'
import { START_GEOMETRY } from './geometry'
import NodeLabel from './NodeLabel.vue'
import NodeOutline from './NodeOutline.vue'

// Start node (§8.3): a right-pointing triangle of Ink planes with one Pulse
// plane, 72px. Exactly one per project; no status, no priority, no sub-items. `variant="sheet"` is the 40px form with
// the label on the left; with `level` it is the 30px mark at the bottom of an inner sheet (where that level starts).
// `outline` draws the triangle's outline alone (see `GRAPH_NODE_OUTLINES`), at the same size.
const props = withDefaults(defineProps<{
  label?: string
  meta?: string
  showLabel?: boolean
  variant?: GraphNodeVariant
  /** The start of a level, not of the project (sheet form only): drawn smaller. */
  level?: boolean
  /** Draw the outline alone, solid or dashed, without the planes (see `GRAPH_NODE_OUTLINES`). */
  outline?: GraphNodeOutline
  /** The outline's ink (only with `outline`): `muted` draws it Ash. */
  outlineTone?: GraphNodeOutlineTone
  class?: HTMLAttributes['class']
}>(), { label: 'Start', meta: 'KICKOFF', showLabel: true, variant: 'default', outlineTone: 'default' })

const sheet = computed(() => props.variant === 'sheet')
const px = computed(() => sheet.value ? (props.level ? 30 : 40) : 72)
</script>

<template>
  <div
    data-slot="graph-node"
    data-kind="start"
    :data-variant="variant"
    :data-outline="outline"
    :class="cn('inline-flex items-center text-foreground', sheet ? 'flex-row gap-3' : 'w-35 flex-col gap-2 pt-1', props.class)"
  >
    <NodeLabel v-if="sheet && showLabel" side="left" :title="label" :meta="meta" weight="goal"><slot /></NodeLabel>
    <svg
      viewBox="0 0 72 72"
      :width="px"
      :height="px"
      class="shrink-0"
      :overflow="outline ? 'visible' : undefined"
      role="img"
      :aria-label="level ? 'Start of this level' : 'Start of the project'"
    >
      <NodeOutline v-if="outline" :outline="START_GEOMETRY.outline" :ribs="START_GEOMETRY.ribs" :stroke="outline" :tone="outlineTone" :scale="72 / px" />
      <template v-else>
        <g stroke="var(--ink)" stroke-opacity="0.25" stroke-width="1" stroke-linejoin="miter">
          <polygon v-for="(points, i) in START_GEOMETRY.facets" :key="i" :points="points" :fill="START_FACET_FILLS[i]" />
        </g>
        <polygon :points="START_GEOMETRY.outline" fill="none" stroke="var(--node-edge)" stroke-width="2" stroke-linejoin="miter" />
      </template>
    </svg>
    <NodeLabel v-if="!sheet && showLabel" :title="label" :meta="meta" weight="goal"><slot /></NodeLabel>
  </div>
</template>
