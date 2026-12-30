<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  label: string
  segments: readonly { label: string; percent: number; tone?: 1 | 2 | 3 | 4 | 5 }[]
  /** Omit for the compact distribution. Zero makes the whole remainder draggable. */
  modelValue?: number
  color?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [number]
  pick: [event: PointerEvent, percent: number]
}>()
const track = ref<HTMLElement>()
const moving = ref<number>()
const remaining = computed(() => Math.max(0, 100 - props.segments.reduce((sum, s) => sum + s.percent, 0)))
const cut = computed(() => Math.min(remaining.value, Math.max(0, props.modelValue ?? 0)))
const lead = computed(() => remaining.value - cut.value)
const summary = computed(() => props.segments.map((s) => s.label + ' ' + s.percent + '%').join(', '))

function start(e: PointerEvent) {
  if (!e.isPrimary || e.button !== 0) return
  moving.value = e.pointerId
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function move(e: PointerEvent) {
  if (moving.value !== e.pointerId || !track.value) return
  const rect = track.value.getBoundingClientRect()
  const left = Math.round(((e.clientX - rect.left) * 100) / rect.width)
  emit('update:modelValue', Math.min(remaining.value, Math.max(0, remaining.value - left)))
}
function key(e: KeyboardEvent) {
  const target: Record<string, number> = {
    ArrowLeft: cut.value + 1,
    ArrowRight: cut.value - 1,
    Home: remaining.value,
    End: 0,
  }
  const n = target[e.key]
  if (n === undefined) return
  e.preventDefault()
  emit('update:modelValue', Math.min(remaining.value, Math.max(0, n)))
}
</script>

<template>
  <div
    v-if="modelValue === undefined"
    data-slot="allocation-bar"
    role="img"
    class="flex h-2 w-full overflow-hidden border border-foreground bg-muted"
    :aria-label="[label, summary].filter(Boolean).join(', ')"
    :title="summary"
  >
    <span
      v-for="(s, i) in segments"
      :key="i"
      aria-hidden="true"
      :style="{ width: s.percent + '%', backgroundColor: 'var(--chart-' + (s.tone ?? 1) + ')' }"
    />
  </div>
  <div
    v-else
    ref="track"
    data-slot="allocation-bar"
    role="group"
    :aria-label="label"
    class="relative h-5 touch-none select-none bg-muted outline outline-1 -outline-offset-1 outline-foreground"
    :style="{ '--piece': color || 'var(--chart-1)' }"
  >
    <span
      v-if="remaining < 100"
      class="absolute inset-y-0 right-0 border border-dashed border-muted-foreground"
      :style="{ width: 100 - remaining + '%' }"
    />
    <span
      v-if="lead"
      data-part="remaining"
      class="absolute inset-y-0 left-0 bg-[var(--piece)]"
      :class="cut ? 'cursor-default' : 'cursor-grab'"
      :style="{ width: lead + '%' }"
      @pointerdown.prevent="!cut && emit('pick', $event, remaining)"
    />
    <span
      v-if="cut"
      data-part="piece"
      class="absolute inset-y-0 cursor-grab bg-[var(--piece)] outline outline-1 outline-foreground"
      :class="moving === undefined && 'translate-x-2 translate-y-1'"
      :style="{ left: lead + '%', width: cut + '%' }"
      @pointerdown.prevent="emit('pick', $event, cut)"
    />
    <span
      v-if="remaining"
      role="slider"
      tabindex="0"
      :aria-label="label"
      :aria-valuemin="0"
      :aria-valuemax="remaining"
      :aria-valuenow="lead"
      :aria-valuetext="cut + '%'"
      class="absolute -inset-y-1 w-3 -translate-x-1/2 cursor-ew-resize border border-foreground bg-background focus-visible:ring-2 focus-visible:ring-ring"
      :style="{ left: lead + '%' }"
      @pointerdown.prevent="start"
      @pointermove="move"
      @lostpointercapture="moving = undefined"
      @keydown="key"
    >
      <span class="absolute inset-y-1 left-1/2 border-l border-foreground" />
    </span>
  </div>
</template>
