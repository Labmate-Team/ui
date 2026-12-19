<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { GraphNodeOutline, GraphNodeOutlineTone, GraphNodeVariant, TaskPriority, WorkStatus } from './types'
import { computed } from 'vue'
import { cn } from '#/lib/utils'
import { TASK_FACET_TONES } from './facets'
import { TASK_GEOMETRY } from './geometry'
import { STATUS_GLYPH, statusPlanes } from '../status-chip/glyphs'
import LabIcon from '../lab-icon/LabIcon.vue'
import InsideBadge from './InsideBadge.vue'
import NodeLabel from './NodeLabel.vue'
import NodeOutline from './NodeOutline.vue'
import PriorityLight from './PriorityLight.vue'
import { NODE_TEXT, STATUS_NAME } from './types'

// Task node (§8): a diamond of four facets in its status planes, 56px; the
// status glyph sits in the middle. Priority lights the task only while it is
// ongoing (§10.4). `variant="sheet"` is the 36px form with the label on the left; `inside` marks a task that holds
// other nodes. `outline` draws the diamond's outline alone (see `GRAPH_NODE_OUTLINES`): status, priority and the
// light are not drawn; `inside` still is.
const props = withDefaults(defineProps<{
  status?: WorkStatus
  label: string
  /** Task ID, written LAB-nnn (§4.1). */
  code?: string
  /** Replaces the code as the meta line (the sheet form writes `code · status` here). */
  meta?: string
  priority?: TaskPriority
  variant?: GraphNodeVariant
  /** Holds other nodes: draws the stacked-layers badge. */
  inside?: boolean
  /** 嵌套探索中，节点可以同时是探索父任务和上层的胜出分支。 */
  exploration?: boolean
  workgraphTag?: 'pruned' | 'promoted' | null
  /** Traced (§10.5) — lit regardless of priority. */
  lit?: boolean
  showLabel?: boolean
  /** Draw the outline alone, solid or dashed: no status planes, glyph or light (see `GRAPH_NODE_OUTLINES`). */
  outline?: GraphNodeOutline
  /** The outline's ink (only with `outline`): `muted` draws it Ash. */
  outlineTone?: GraphNodeOutlineTone
  class?: HTMLAttributes['class']
}>(), { status: 'ongoing', showLabel: true, variant: 'default', outlineTone: 'default' })

const c = computed(() => statusPlanes(props.status))
const glyph = computed(() => STATUS_GLYPH[props.status])
const sheet = computed(() => props.variant === 'sheet')
const px = computed(() => sheet.value ? 36 : 56)
const lightOn = computed(() => !props.outline && (props.lit || props.status === 'ongoing'))
const name = computed(() => props.outline
  ? 'Task'
  : `Task, ${STATUS_NAME[props.status]}${props.priority && props.status === 'ongoing' ? `, ${props.priority.toUpperCase()}` : ''}`)
</script>

<template>
  <div
    data-slot="graph-node"
    data-kind="task"
    :data-status="outline ? undefined : status"
    :data-variant="variant"
    :data-outline="outline"
    :class="cn('inline-flex items-center text-foreground', sheet ? 'flex-row gap-3' : 'w-35 flex-col gap-2 pt-1', props.class)"
  >
    <NodeLabel v-if="sheet && showLabel" side="left" :title="label" :meta="meta ?? code" weight="task"><slot /></NodeLabel>
    <span class="relative inline-flex">
      <PriorityLight v-if="lightOn" :radius="sheet ? 32 : 50" :priority="priority" :lit="lit" />
      <svg
        viewBox="0 0 56 56"
        :width="px"
        :height="px"
        class="relative shrink-0"
        :overflow="outline ? 'visible' : undefined"
        role="img"
        :aria-label="name"
      >
        <NodeOutline v-if="outline" :outline="TASK_GEOMETRY.outline" :ribs="TASK_GEOMETRY.ribs" :stroke="outline" :tone="outlineTone" :scale="56 / px" />
        <template v-else>
          <g :stroke="c.d" stroke-width="0.75" stroke-linejoin="miter">
            <polygon v-for="(points, i) in TASK_GEOMETRY.facets" :key="i" :points="points" :fill="c[TASK_FACET_TONES[i]!]" />
          </g>
          <polygon :points="TASK_GEOMETRY.outline" fill="none" stroke="var(--node-edge)" stroke-width="1.5" stroke-linejoin="miter" />
          <g v-if="glyph.d" transform="translate(19 19) scale(0.75)">
            <path :d="glyph.d" :fill="glyph.fill ? c.g : 'none'" :stroke="c.g" stroke-width="2.6" stroke-linejoin="miter" stroke-linecap="square" />
          </g>
        </template>
      </svg>
      <InsideBadge v-if="inside" :size="px" />
      <span v-if="exploration && !outline" data-slot="graph-node-exploration" class="pointer-events-none absolute -right-1 -top-1 inline-flex bg-brand text-brand-foreground">
        <LabIcon name="explore" :size="16" :label="NODE_TEXT.exploration" />
      </span>
      <span v-if="workgraphTag && !outline" data-slot="graph-node-result" class="pointer-events-none absolute -left-1 -bottom-1 inline-flex bg-background text-foreground">
        <LabIcon :name="workgraphTag === 'pruned' ? 'prune' : 'promote'" :size="16" :label="NODE_TEXT[workgraphTag]" />
      </span>
    </span>
    <NodeLabel v-if="!sheet && showLabel" :title="label" :meta="meta ?? code" weight="task"><slot /></NodeLabel>
  </div>
</template>
