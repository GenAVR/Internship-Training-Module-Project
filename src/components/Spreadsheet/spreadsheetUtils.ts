export interface CellPos {
  row: number
  col: number
}

export function columnLabel(index: number) {
  let label = ''
  let num = index
  while (num >= 0) {
    label = String.fromCharCode(65 + (num % 26)) + label
    num = Math.floor(num / 26) - 1
  }
  return label
}

export function cellRef(row: number, col: number) {
  return `${columnLabel(col)}${row + 1}`
}

export function parseCellRef(ref: string): CellPos | null {
  const match = ref.trim().match(/^([A-Z]+)(\d+)$/i)
  if (!match) return null
  const letters = match[1].toUpperCase()
  let col = 0
  for (let i = 0; i < letters.length; i++) {
    col = col * 26 + (letters.charCodeAt(i) - 64)
  }
  return { row: Number(match[2]) - 1, col: col - 1 }
}

export function parseRange(range: string): CellPos[] {
  const [start, end] = range.split(':')
  const startCell = parseCellRef(start)
  const endCell = parseCellRef(end ?? start)
  if (!startCell || !endCell) return []
  const cells: CellPos[] = []
  for (let row = startCell.row; row <= endCell.row; row++) {
    for (let col = startCell.col; col <= endCell.col; col++) {
      cells.push({ row, col })
    }
  }
  return cells
}

export function normalizeRange(start: CellPos, end: CellPos) {
  return {
    startRow: Math.min(start.row, end.row),
    endRow: Math.max(start.row, end.row),
    startCol: Math.min(start.col, end.col),
    endCol: Math.max(start.col, end.col),
  }
}

export function isInRange(
  row: number,
  col: number,
  start: CellPos,
  end: CellPos,
) {
  const { startRow, endRow, startCol, endCol } = normalizeRange(start, end)
  return row >= startRow && row <= endRow && col >= startCol && col <= endCol
}

export function getCellRawValue(grid: string[][], row: number, col: number) {
  return grid[row]?.[col] ?? ''
}

export function evaluateFormula(formula: string, grid: string[][]) {
  const fnMatch = formula.match(/^=(SUM|AVERAGE)\(([^)]+)\)$/i)
  if (!fnMatch) return '#ERR'

  const fn = fnMatch[1].toUpperCase()
  const cells = parseRange(fnMatch[2])
  const values = cells
    .map(({ row, col }) => Number(getCellRawValue(grid, row, col)))
    .filter((value) => !Number.isNaN(value))

  if (values.length === 0) return '0'
  if (fn === 'SUM') return String(values.reduce((sum, value) => sum + value, 0))
  if (fn === 'AVERAGE') {
    return String(values.reduce((sum, value) => sum + value, 0) / values.length)
  }
  return '#ERR'
}

export function getDisplayValue(grid: string[][], row: number, col: number) {
  const raw = getCellRawValue(grid, row, col)
  if (raw.startsWith('=')) {
    return evaluateFormula(raw, grid)
  }
  return raw
}

export function buildDisplayGrid(grid: string[][]) {
  return grid.map((row, rowIndex) =>
    row.map((_, colIndex) => getDisplayValue(grid, rowIndex, colIndex)),
  )
}
