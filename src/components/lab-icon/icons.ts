// The LabMate icon set (§6.4), verbatim from the design doc: straight segments
// on a 24px grid with 2px padding. Rendered with miter joins and square caps.
export const LAB_ICONS = {
  project: 'M9 3h6 M10 3v6l-6 12h16l-6-12V3 M7 15h10',
  // Costs: an octagonal coin with a squared dollar sign.
  cost: 'M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8z M15 8.5H9V12h6v3.5H9 M12 7v1.5 M12 15.5V17',
  overview: 'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z',
  kanban: 'M3 4h5v16H3z M10 4h5v10h-5z M17 4h4v7h-4z',
  week: 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4 M7 14h2 M11 14h2 M15 14h2',
  human: 'M10.5 3h3l2 2v3l-2 2h-3l-2-2V5z M4 21l2-6 3-2h6l3 2 2 6z',
  agent: 'M12 3l5 3v5l-5 3-5-3V6z M9.5 8.5h5 M5 21l2-5h10l2 5z',
  task: 'M4 4h16v16H4z M8 12l3 3 5-6',
  done: 'M12 2l9 5v10l-9 5-9-5V7z M8 12l3 3 5-6',
  running: 'M7 4l13 8-13 8z',
  paused: 'M6 4h4v16H6z M14 4h4v16h-4z',
  blocked: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z M7 17L17 7',
  alert: 'M12 3l10 18H2z M12 10v5 M12 17.5v1',
  clock: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z M12 7v5l3 3',
  milestone: 'M5 21V3 M5 4h13l-3 4 3 4H5',
  handoff: 'M4 8h13l-3-3 M20 16H7l3 3',
  depends: 'M3 4h7v6H3z M14 14h7v6h-7z M6.5 10v7h7.5',
  chat: 'M3 4h18v12h-9l-5 4v-4H3z',
  log: 'M5 3h10l4 4v14H5z M15 3v4h4 M8 11h8 M8 15h8',
  explore: 'M10 17h4v4h-4z M12 17v-6H5V7 M12 11h7V7 M3 3h4v4H3z M17 3h4v4h-4z',
  prune: 'M5 21V3 M5 15l7-7 M14 4l7 7 M21 4l-7 7',
  promote: 'M4 20h16 M12 16V4 M5 11l7-7 7 7',
  experiment: 'M8 3h8 M9 3v14l3 4 3-4V3 M9 12h6',
  memory: 'M12 3l9 4-9 4-9-4z M3 12l9 4 9-4 M3 17l9 4 9-4',
  // Resource rack with two bays, status lights and opposite chamfered corners.
  resource: 'M6 3h15v7H3V6z M7 6.5h.25 M14 6.5h3 M3 14h18v4l-3 3H3z M7 17.5h.25 M14 17.5h3',
  // Resource inventory: an AI sparkle, a database cylinder and a GPU board.
  model: 'M10 4l2.5 6.5L19 13l-6.5 2.5L10 22l-2.5-6.5L1 13l6.5-2.5z M19 2v5 M16.5 4.5h5',
  database: 'M3 6a9 3.5 0 1 0 18 0a9 3.5 0 1 0-18 0 M3 6v12a9 3.5 0 0 0 18 0V6 M3 12a9 3.5 0 0 0 18 0',
  gpu: 'M2 5h20v12H2z M6 17v3h8v-3 M7 8h4l2 3-2 3H7l-2-3z M17 9v4',
  sidebarOpen: 'M3 4h18v16H3z M9 4v16 M14 9l3 3-3 3',
  sidebarClose: 'M3 4h18v16H3z M9 4v16 M17 9l-3 3 3 3',
  chevronDown: 'M7 10l5 5 5-5',
  help: 'M7 3h10l4 4v10l-4 4H7l-4-4V7z M9 9l2-2h3l2 2v2l-4 2v1 M12 17h.01',
  refresh: 'M21 4v6h-6 M21 10l-6-6H9L3 10 M3 20v-6h6 M3 14l6 6h6l6-6',
  compute: 'M7 7h10v10H7z M10 3v4 M14 3v4 M10 17v4 M14 17v4 M3 10h4 M3 14h4 M17 10h4 M17 14h4',
  search: 'M10 3l6 3.5v7L10 17l-6-3.5v-7z M15 15l6 6',
  settings: 'M12 2l9 5v10l-9 5-9-5V7z M12 9l3 1.5v3L12 15l-3-1.5v-3z',
  add: 'M12 4v16 M4 12h16',
  edit: 'M3.5 20.5v-4l13-13 4 4-13 13z M13.5 6.5l4 4',
  check: 'M4 12.5l5 5 11-11',
  close: 'M5 5l14 14 M19 5L5 19',
  // Graph controls (labmate panel: zoom strip and focus): minus pairs with add; fit is four corner brackets; focus is a target —
  // an octagon ring (circles become octagons, §2.1) with four ticks, so it never reads as add.
  minus: 'M4 12h16',
  fit: 'M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5',
  focus: 'M9.5 6h5L18 9.5v5L14.5 18h-5L6 14.5v-5z M12 2v4 M12 18v4 M2 12h4 M18 12h4',
  // Stacked sheets: the levels of the graph (the panel's stacked view, and "has an inside").
  layers: 'M12 3l9 4.5-9 4.5-9-4.5z M3 12l9 4.5 9-4.5 M3 16.5l9 4.5 9-4.5',
  // Annotation and artifact controls (labmate panel, Artifacts page): trash is a can with straight sides (suggest
  // deleting); thumb is a raised thumb on a cuff, its slants at 60° (like); external is a box with an arrow leaving its
  // corner at 45° (open in a new tab); text is three lines of copy, the last short (the body); changes is a plus over
  // a minus (what changed).
  trash: 'M3 6h18 M9 6V3h6v3 M5 6v15h14V6 M10 10v7 M14 10v7',
  thumb: 'M3 11h4v10H3z M7 11l4-7h2v7h7v5l-3 5H7',
  external: 'M10 4H4v16h16v-6 M14 4h6v6 M20 4l-9 9',
  text: 'M4 6h16 M4 12h16 M4 18h10',
  changes: 'M12 3v10 M7 8h10 M7 19h10',
  // Markdown editor toolbar (labmate panel, Artifacts page): heading is an H; bold is a B of two chamfered bowls; code is
  // a pair of 45° angle brackets; list is three short ticks with lines; checklist is a done item over an open item, each
  // a box followed by a line: the top box solid (its outline plus three short bars that cover its inside), the bottom one
  // open. Not a literal tick: at 16px the 2px stroke leaves a 2px hole in a 6px box, too small to draw a tick in, so
  // "done" is the filled box. Edges sit on whole pixels at 16px (multiples of 1.5 units, the stroke 3 units);
  // table is a frame with a header rule and one column rule; preview is an eye — a chamfered lozenge with a square pupil
  // (the rendered view); source is a pair of braces (the markdown text).
  heading: 'M5 4v16 M19 4v16 M5 12h14',
  bold: 'M6 4h8l3 3v2l-3 3H6z M6 12h9l3 3v2l-3 3H6z',
  code: 'M9 6l-6 6 6 6 M15 6l6 6-6 6',
  list: 'M4 6h1 M9 6h12 M4 12h1 M9 12h12 M4 18h1 M9 18h12',
  checklist: 'M3 3h6v6H3z M4.5 4.5h3 M4.5 6h3 M4.5 7.5h3 M13.5 6H21 M3 15h6v6H3z M13.5 18H21',
  table: 'M3 5h18v14H3z M3 10h18 M10 5v14',
  preview: 'M3 12l4-4h10l4 4-4 4H7z M10 10h4v4h-4z',
  source: 'M9 4H7v6l-2 2 2 2v6h2 M15 4h2v6l2 2-2 2v6h-2',
  // Account: logout is a door open on the right with an arrow leaving through it (the sidebar's account row).
  logout: 'M13 4H4v16h9 M9 12h11 M16 8l4 4-4 4',
} as const

export type LabIconName = keyof typeof LAB_ICONS
export const LAB_ICON_NAMES = Object.keys(LAB_ICONS) as LabIconName[]

/** Icon sizes and their stroke weights (§6.2): smaller icons draw heavier. */
export type LabIconSize = 16 | 20 | 24 | 32
export const LAB_ICON_STROKE: Record<LabIconSize, number> = { 16: 2, 20: 1.75, 24: 1.5, 32: 1.25 }
