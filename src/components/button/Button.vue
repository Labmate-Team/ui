<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ButtonVariants } from '.'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { Spinner } from '#/components/spinner'
import { cn } from '#/lib/utils'
import { buttonVariants } from '.'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  /** Muted resting color for ghost toolbar actions; interaction restores foreground. */
  tone?: 'default' | 'muted'
  /** Ghost only: no resting mark at all — the icon plate (icon sizes) and the text underline (§7.13) are dropped, the
   *  hover / press chip stays. For buttons inside a framed group whose frame already reads as the control (GraphZoom's
   *  cells, an editor toolbar's cells); a standalone ghost button keeps its marks. Placed directly in a frame that
   *  carries `data-cell-frame`, a bare button is one CELL of it: no chamfer of its own (only the frame is cut), except
   *  that the first cell's top-left and the last cell's bottom-right follow the frame's control chamfer inside its
   *  stroke edge, so a fill (hover chip, pressed) meets the frame and the 1px dividers flush; `aria-pressed="true"`
   *  fills it Ink with a Paper glyph; its focus ring is drawn inside it (style.css). Outside such a frame none of this
   *  applies. */
  bare?: boolean
  /** Corner shape, orthogonal to size. `circle` forces rounded-full over the
   *  size's rounded-md — use with size="icon"/"icon-sm" for a round icon button
   *  instead of hand-writing `class="rounded-full"` at the call site. */
  shape?: ButtonVariants['shape']
  /** Stretch to the full width of the parent. Full-width buttons (primary AND
   *  ghost) swap the press-scale for a color-press — a uniform scale on a wide
   *  button lurches sideways. */
  block?: boolean
  /** Busy state: shows a centered spinner, blocks clicks, stays FULL color
   *  (busy ≠ disabled). Layout never shifts — the label is hidden in place and
   *  the spinner overlays it, so it works for any width without a glyph swap. */
  loading?: boolean
  /** Loading behavior copied from the contract bench:
   *  - overlay: hide label in place and center a spinner (text-only buttons)
   *  - icon: keep content visible and spin the leading icon (no glyph swap)
   *  - leading: animate a spinner slot before the label (full-width CTAs)
   *  - manual: only the busy chrome (full color, blocked clicks) — the caller
   *    renders its own loading glyph in the slot (e.g. an icon↔spinner↔result
   *    swap that must stay in place). The button draws no spinner of its own.
   */
  loadingMode?: 'overlay' | 'icon' | 'leading' | 'manual'
  /** Inert + faded. Declared as a prop (not just a fallthrough attr) so we can
   *  OR it with `loading` without one clobbering the other. */
  disabled?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  as: 'button',
  loadingMode: 'overlay',
})

// Only stamp native `disabled` on real <button>s (an <a as="a"> can't be
// disabled). Loading also disables to swallow double-clicks; busy ≠ disabled
// visually is handled in style.css ([data-loading]:disabled stays full color).
const isNativeButton = computed(() => !props.asChild && props.as === 'button')
const isDisabled = computed(() =>
  isNativeButton.value && (props.disabled || props.loading) ? true : undefined,
)
const resolvedVariant = computed<ButtonVariants['variant']>(() => props.variant ?? 'default')
// A bare ghost directly inside a cell frame ([data-cell-frame], see `bare`) is a cell: square, the outer corners follow the
// frame (rounded-md, --stroke edge); pressed (aria-pressed="true") it is a plain Ink fill with a Paper glyph, up to the
// dividers and the frame. No focus shadow ring (it would spill over the frame and the next cell): the focus outline is
// drawn inside the cell (style.css). Every class is gated on the frame, so a bare button anywhere else keeps its look.
// (Written out in full: Tailwind only generates the classes it finds verbatim in the source.)
const BARE_CELL = [
  '[[data-cell-frame]>&]:rounded-none',
  '[[data-cell-frame]>&]:first:rounded-tl-[calc(var(--chamfer-control)-var(--stroke))]',
  '[[data-cell-frame]>&]:last:rounded-br-[calc(var(--chamfer-control)-var(--stroke))]',
  '[[data-cell-frame]>&]:aria-pressed:bg-foreground',
  '[[data-cell-frame]>&]:aria-pressed:text-background',
  '[[data-cell-frame]>&]:focus-visible:ring-0',
].join(' ')
const buttonClass = computed(() =>
  cn(
    buttonVariants({ variant: resolvedVariant.value, size: props.size, shape: props.shape }),
    resolvedVariant.value === 'ghost' && props.bare && props.shape !== 'circle' && BARE_CELL,
    resolvedVariant.value === 'ghost' && props.tone === 'muted' && 'text-muted-foreground',
    props.block && 'w-full',
    props.class,
  ),
)
</script>

<template>
  <!-- data-button is a STABLE chrome anchor: when this Button is the child of a
       reka `as-child` trigger (DialogTrigger, DropdownMenuTrigger, …) the trigger's
       own data-slot ("dialog-trigger", …) overrides data-slot="button", which would
       otherwise strip every fill/ring/press rule (all keyed off [data-slot=button]).
       The trigger never sets data-button, so it survives the merge and the button
       chrome in style.css keys off [data-button] instead. -->
  <Primitive
    data-slot="button"
    data-button=""
    :as="as"
    :as-child="asChild"
    :data-variant="resolvedVariant"
    :data-tone="resolvedVariant === 'ghost' ? tone : undefined"
    :data-bare="resolvedVariant === 'ghost' && bare ? '' : undefined"
    :data-size="size || undefined"
    :data-block="block ? '' : undefined"
    :data-loading="loading ? '' : undefined"
    :data-loading-mode="loadingMode"
    :disabled="isDisabled"
    :aria-busy="loading || undefined"
    :class="buttonClass"
  >
    <span
      v-if="loadingMode === 'leading'"
      data-button-leading-spinner
    >
      <Spinner />
    </span>
    <!-- [gap:inherit]:display:contents 在布局上消失,但在 CSS 继承链上仍是 slot
         内容的父元素 —— gap 不是继承属性,不显式转发的话,slot 里做组合的包装组件
         (如 LabelSwap)想 [gap:inherit] 拿到的是这层的 normal(0),不是按钮的
         gap-2/gap-1.5。这里转发一次,按钮的间距契约就能穿透到嵌套组合。 -->
    <span
      data-button-content
      class="contents [gap:inherit]"
    >
      <slot />
    </span>
    <span
      v-if="loading && loadingMode === 'overlay'"
      data-button-spinner
      class="absolute inset-0 grid place-items-center"
    >
      <Spinner />
    </span>
  </Primitive>
</template>
