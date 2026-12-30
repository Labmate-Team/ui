<script setup lang="ts">
import { computed } from 'vue'

/** Percentages are relative to the complete bar. The remainder stays available. */
const props = defineProps<{
  label: string
  segments: readonly { label: string; percent: number; tone?: 1 | 2 | 3 | 4 | 5 }[]
  /** Omit for a compact read-only distribution. */
  modelValue?: number
}>()
const emit = defineEmits<{ 'update:modelValue': [number] }>()
const remaining = computed(() => Math.max(0, 100 - props.segments.reduce((sum, s) => sum + s.percent, 0)))
const selected = computed(() => Math.min(remaining.value, Math.max(0, props.modelValue ?? 0)))
const summary = computed(() => props.segments.map(s => s.label + ' ' + s.percent + '%').join(', '))
</script>

<template>
  <div data-slot="allocation-bar" class="flex w-full min-w-0 overflow-hidden border border-foreground bg-muted"
    :class="modelValue === undefined ? 'h-2' : 'h-7 focus-within:ring-2 focus-within:ring-ring'"
    :role="modelValue === undefined ? 'img' : 'group'" :aria-label="[label, summary].filter(Boolean).join(', ')" :title="summary">
    <span v-for="(s, i) in segments" :key="i" aria-hidden="true"
      :style="{ width: s.percent + '%', backgroundColor: 'var(--chart-' + (s.tone ?? 1) + ')' }" />
    <div v-if="modelValue !== undefined && remaining > 0" class="relative flex-1">
      <span class="absolute inset-y-0 left-0 border-r-2 border-foreground bg-[var(--pulse)]"
        :style="{ width: (selected / remaining) * 100 + '%' }" />
      <input type="range" class="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        :aria-label="label" :aria-valuetext="selected + '%'" :value="selected" min="0" :max="remaining" step="1"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).valueAsNumber)" />
    </div>
  </div>
</template>
