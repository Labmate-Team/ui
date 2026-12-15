import type { ComponentSpec } from '../lib/spec'
import type { MatePickerCandidate, MatePickerRow } from '#/components/mate-picker'
import { computed, defineComponent, h, ref } from 'vue'
import { MatePicker } from '#/components/mate-picker'

const ROLES = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]

// Page-local staging, not shared vocabulary: the picker never searches by itself (the host fetches candidates for the
// query), so the demo filters this small static directory to have something to show. Two people share a name and one has
// none, which is why their hint carries an id tail. Kestrel and Magpie are agents; here an agent's role can't be changed.
const MATES: MatePickerCandidate[] = [
  { id: 'ada', label: 'Ada Lovelace' },
  { id: 'mira', label: 'Mira Chen', hint: 'Already a member · Editor' },
  { id: 'jun-1', label: 'Jun Ruiz', hint: '3b17c4' },
  { id: 'jun-2', label: 'Jun Ruiz', hint: 'b9e2a7' },
  { id: 'sam', label: 'Sam Novak', note: 'Outside allowlist' },
  { id: 'anon', label: 'Unnamed', hint: 'e3f9a1' },
  { id: 'kestrel', label: 'Kestrel', kind: 'agent', roleFixed: true },
  { id: 'magpie', label: 'Magpie', note: 'Paused', kind: 'agent', roleFixed: true },
]

// Owns the page state (plain refs) so the picker stays live across control changes.
const MatePickerDemo = defineComponent({
  props: { loading: Boolean, footer: { type: String, default: undefined } },
  setup(props) {
    const query = ref('')
    const selected = ref<MatePickerRow[]>([
      { id: 'ada', label: 'Ada Lovelace', role: 'owner' },
      { id: 'kestrel', label: 'Kestrel', role: 'editor', kind: 'agent', roleFixed: true },
    ])
    const candidates = computed(() => {
      const q = query.value.trim().toLowerCase()
      return q === '' ? [] : MATES.filter(p => p.label.toLowerCase().includes(q) || (p.hint ?? '').includes(q))
    })
    return () => h(MatePicker, {
      'query': query.value,
      'onUpdate:query': (v: string) => { query.value = v },
      'selected': selected.value,
      'roles': ROLES,
      'candidates': candidates.value,
      'placeholder': 'Search by name',
      'loading': props.loading,
      'footer': props.footer,
      'onAdd': (c: MatePickerCandidate) => { selected.value = [...selected.value, { id: c.id, label: c.label, role: 'editor', note: c.note, kind: c.kind, roleFixed: c.roleFixed }] },
      'onRemove': (id: string) => { selected.value = selected.value.filter(r => r.id !== id) },
      'onUpdate:role': (id: string, role: string) => { selected.value = selected.value.map(r => (r.id === id ? { ...r, role } : r)) },
    })
  },
})

export const matePickerSpec: ComponentSpec = {
  id: 'mate-picker',
  name: 'MatePicker',
  description:
    'Add mates by searching. Chosen mates are rows (name, role, remove); a role that can\'t be changed is plain text. Typing opens the matches under the field — ↑/↓ move, Enter adds, Esc closes.',
  descriptionZh:
    '搜 mate 来加。选上的一行一个 (名字、角色、移除), 角色不能改的写成文字; 打字后在输入框下列出匹配的, ↑↓ 选、回车加上、Esc 收起。',
  interactive: true,
  controls: [
    { kind: 'boolean', key: 'loading', label: 'Loading', default: false },
    { kind: 'string', key: 'footer', label: 'Footer', default: '', placeholder: 'Showing the first 8' },
  ],
  render: state => h(MatePickerDemo, { loading: Boolean(state.loading), footer: String(state.footer ?? '') || undefined }),
}
