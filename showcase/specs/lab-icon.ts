import type { ComponentSpec } from '../lib/spec'
import { h } from 'vue'
import { LAB_ICON_NAMES, LabIcon } from '#/components/lab-icon'

const SIZES = ['16', '20', '24', '32'] as const
const ANNOTATION_ICONS = ['trash', 'thumb', 'external', 'text', 'changes'] as const
const EDITOR_ICONS = ['heading', 'bold', 'code', 'list', 'checklist', 'table', 'preview', 'source'] as const

export const labIconSpec: ComponentSpec = {
  id: 'lab-icon',
  name: 'LabIcon',
  description: 'The LabMate icon set: straight segments on a 24px grid, mitred joins, square caps. Smaller icons draw a heavier stroke.',
  descriptionZh: 'LabMate 图标集:24px 网格上的直线段,斜接拐角、方头端点。越小的图标笔画越粗。',
  controls: [
    { kind: 'enum', key: 'name', label: 'Icon', options: LAB_ICON_NAMES, default: 'project', display: 'select' },
    { kind: 'enum', key: 'size', label: 'Size', options: SIZES, default: '24', display: 'segmented' },
    { kind: 'boolean', key: 'solid', label: 'Solid', default: false },
  ],
  examples: [
    {
      name: 'The set',
      nameZh: '完整图标集',
      render: () => LAB_ICON_NAMES.map(name =>
        h('span', { class: 'flex w-20 flex-col items-center gap-2' }, [
          h(LabIcon, { name, size: 24 }),
          h('span', { class: 'text-data text-subtle-foreground' }, name),
        ])),
    },
    {
      name: 'Annotation icons',
      nameZh: '批注用的图标',
      note: 'Suggest deleting, like, open in a new tab, the body, what changed — at 16, 20 and 24px.',
      noteZh: '建议删除、赞、在新标签页打开、正文、改动——16、20、24px。',
      render: () => ANNOTATION_ICONS.map(name =>
        h('span', { class: 'flex w-24 flex-col items-center gap-2' }, [
          h('span', { class: 'flex items-end gap-3' }, ([16, 20, 24] as const).map(size => h(LabIcon, { name, size }))),
          h('span', { class: 'text-data text-subtle-foreground' }, name),
        ])),
    },
    {
      name: 'Editor toolbar icons',
      nameZh: '编辑器工具栏的图标',
      note: 'Heading, bold, inline code, bullet list, task list, table; the rendered view and the markdown source — at 16, 20 and 24px.',
      noteZh: '标题、粗体、行内代码、无序列表、任务列表、表格; 所见与源码——16、20、24px。',
      render: () => EDITOR_ICONS.map(name =>
        h('span', { class: 'flex w-24 flex-col items-center gap-2' }, [
          h('span', { class: 'flex items-end gap-3' }, ([16, 20, 24] as const).map(size => h(LabIcon, { name, size }))),
          h('span', { class: 'text-data text-subtle-foreground' }, name),
        ])),
    },
    {
      name: 'Stroke follows size',
      nameZh: '笔画随尺寸变化',
      note: '16 → 2px, 20 → 1.75px, 24 → 1.5px, 32 → 1.25px.',
      render: () => ([16, 20, 24, 32] as const).map(size => h(LabIcon, { name: 'done', size })),
    },
  ],
  render: state => h(LabIcon, { name: state.name as never, size: Number(state.size) as never, solid: Boolean(state.solid) }),
}
