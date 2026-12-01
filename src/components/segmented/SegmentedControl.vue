<script setup lang="ts" generic="T extends string | number">
import type { HTMLAttributes } from 'vue'
import type { SegmentedItem } from '.'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cn } from '#/lib/utils'
import { LabIcon } from '../lab-icon'

const props = defineProps<{
  /** Selected value (v-model). Falls back to the first item when unset. */
  modelValue?: T
  items: SegmentedItem<T>[]
  ariaLabel?: string
  /** Control height: `default` 44px, `sm` 36px (the small rung, beside a sm Select trigger or Button). */
  size?: 'sm' | 'default'
  class?: HTMLAttributes['class']
}>()

const emit = defineEmits<{ 'update:modelValue': [value: T] }>()

const root = ref<HTMLElement>()
// The sliding thumb is positioned by MEASURING the active item (offset box) — it
// shares the item's exact footprint so the slide can never mismatch widths.
const indicator = ref({ left: 0, top: 0, width: 0, height: 0 })
const motion = ref(false)
// press-shrink fires ONLY when the already-active item is pressed (non-active
// items shrink via their own ::before:active in style.css).
const pressed = ref(false)
let userMotionPending = false

const active = computed<T | undefined>(() => props.modelValue ?? props.items[0]?.value)

function sync(animate = false) {
  const host = root.value
  const el = host?.querySelector<HTMLElement>('[data-active="true"]')
  if (!host || !el)
    return
  motion.value = animate
  // Measured from the boxes, not offsetLeft / offsetTop: those round to whole pixels, and the items sit --stroke (1.5px)
  // inside the frame, so a rounded offset put the thumb half a pixel low and its corner poked out of the frame's cut
  // corner. The ratio undoes a scale transform on an ancestor (the computed width is untransformed and unrounded, the
  // rects are transformed; box-sizing is border-box).
  const box = host.getBoundingClientRect()
  const at = el.getBoundingClientRect()
  const cssWidth = Number.parseFloat(getComputedStyle(host).width)
  const k = cssWidth > 0 && box.width > 0 ? box.width / cssWidth : 1
  indicator.value = {
    left: (at.left - box.left) / k,
    top: (at.top - box.top) / k,
    width: at.width / k,
    height: at.height / k,
  }
  if (!animate) {
    if (motionFrame)
      cancelAnimationFrame(motionFrame)
    motionFrame = requestAnimationFrame(() => {
      motion.value = true
    })
  }
}

watch(() => [active.value, props.items] as const, () => nextTick(() => {
  const animate = userMotionPending
  userMotionPending = false
  sync(animate)
}), { deep: true })

let ro: ResizeObserver | undefined
let motionFrame = 0
onMounted(() => {
  nextTick(() => {
    sync(false)
  })
  ro = new ResizeObserver(() => sync(false))
  if (root.value)
    ro.observe(root.value)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  if (motionFrame)
    cancelAnimationFrame(motionFrame)
})

const thumbStyle = computed(() => ({
  translate: `${indicator.value.left}px ${indicator.value.top}px`,
  width: `${indicator.value.width}px`,
  height: `${indicator.value.height}px`,
  scale: pressed.value ? '0.97' : '1',
  // hide until measured so it never flashes a 0-width chip at the origin
  opacity: indicator.value.width > 0 ? '1' : '0',
}))

function select(item: SegmentedItem<T>) {
  if (item.disabled || item.value === active.value)
    return
  userMotionPending = true
  emit('update:modelValue', item.value)
}
function onDown(item: SegmentedItem<T>) {
  pressed.value = item.value === active.value
}
function clearPress() {
  pressed.value = false
}
</script>

<template>
  <div
    ref="root"
    data-slot="segmented"
    role="radiogroup"
    :aria-label="ariaLabel"
    :data-size="size === 'sm' ? 'sm' : undefined"
    :class="cn(props.class)"
  >
    <div
      data-segment-thumb
      :data-motion="motion ? 'true' : 'false'"
      :style="thumbStyle"
    />
    <button
      v-for="item in items"
      :key="String(item.value)"
      type="button"
      role="radio"
      data-segment-item
      :data-active="active === item.value"
      :aria-checked="active === item.value"
      :disabled="item.disabled"
      :data-icon-only="item.icon ? 'true' : undefined"
      :aria-label="item.icon ? (item.label ?? String(item.value)) : undefined"
      :title="item.icon ? (item.label ?? String(item.value)) : undefined"
      @pointerdown="onDown(item)"
      @pointerup="clearPress"
      @pointerleave="clearPress"
      @pointercancel="clearPress"
      @click="select(item)"
    >
      <slot
        name="item"
        :item="item"
      >
        <LabIcon v-if="item.icon" :name="item.icon" :size="16" />
        <template v-else>
          {{ item.label ?? item.value }}
        </template>
      </slot>
    </button>
  </div>
</template>
