<script setup lang="ts">
import type { GraphNodeOutline, GraphNodeOutlineTone } from './types'
import { computed } from 'vue'

// The outline form of a node's shape, drawn inside the node's own SVG (see `GRAPH_NODE_OUTLINES`): the outline over a
// hollow fill, the facet seams (`ribs` in geometry.ts) as thin ribs, nothing in the status planes. Strokes keep one
// screen weight whatever the shape's grid and size: outline 1.5px, ribs 1px, dashes 5px on 3px. `scale` is how many
// grid units one screen pixel spans where the shape is drawn (grid size / drawn size, divided by any CSS scale on it).
const props = defineProps<{
  outline: string
  ribs: readonly string[]
  /** A closed seam inside the shape (the goal's core). */
  core?: string
  stroke: GraphNodeOutline
  tone: GraphNodeOutlineTone
  scale: number
}>()

const edge = computed(() => props.tone === 'muted' ? 'var(--node-edge-muted)' : 'var(--node-edge)')
const dash = computed(() => props.stroke === 'dashed' ? `${5 * props.scale} ${3 * props.scale}` : undefined)
</script>

<template>
  <g data-slot="graph-node-outline" :data-stroke="stroke" stroke-linejoin="miter">
    <polygon :points="outline" fill="var(--node-hollow)" />
    <g fill="none" stroke="var(--node-rib)" :stroke-width="scale">
      <polyline v-for="(points, i) in ribs" :key="i" :points="points" />
      <polygon v-if="core" :points="core" />
    </g>
    <polygon :points="outline" fill="none" :stroke="edge" :stroke-width="1.5 * scale" :stroke-dasharray="dash" />
  </g>
</template>
