import type { MateKind } from '#/components/mate-avatar'

/** A chosen mate: one row with a role Select and a remove action. `note` is a short marker shown beside the name. */
export interface MatePickerRow {
  id: string
  label: string
  role: string
  note?: string
  /** Human or agent: the shape of the avatar. Missing = `'human'`. */
  kind?: MateKind
  /** The role can't be changed: its label is plain text in the place of the Select. The row can still be removed. Missing = `false`. */
  roleFixed?: boolean
}

/** One option of the role Select. */
export interface MatePickerRole {
  value: string
  label: string
}

/** A search result. `hint` is quiet text on the right (an id tail, "already a member"), `note` a marker chip beside the name. */
export interface MatePickerCandidate {
  id: string
  label: string
  hint?: string
  note?: string
  /** Human or agent: the shape of the avatar. Missing = `'human'`. */
  kind?: MateKind
  /** Not shown in the list: `add` hands it over with the candidate, for the host to put on the row. Missing = `false`. */
  roleFixed?: boolean
}
