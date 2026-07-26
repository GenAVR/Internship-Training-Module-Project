import {
  evaluateFormula,
  getCellRawValue,
} from '../components/Spreadsheet/spreadsheetUtils'

export interface ModuleExercise {
  instructions: string[]
  initialData?: string[][]
  task: string
  validate: (grid: string[][]) => { ok: boolean; message: string }
}

function cellHasContent(grid: string[][], row: number, col: number) {
  return getCellRawValue(grid, row, col).trim().length > 0
}

function gridHasFormula(grid: string[][], fn: 'SUM' | 'AVERAGE') {
  return grid.some((row) =>
    row.some((cell) => cell.trim().toUpperCase().startsWith(`=${fn}(`)),
  )
}

export const moduleWorkspaceContent: Record<string, ModuleExercise> = {
  'intro-cells': {
    instructions: [
      'Column A holds product names for a shipping batch.',
      'Column B holds units shipped per SKU.',
      'Start a formula by typing =, then click a cell such as A3, B3, or C3 to insert that cell reference automatically.',
      'Click and drag across cells to quickly select a full row or range.',
      'Add a new row below the sample products.',
    ],
    initialData: [
      ['Product', 'Units', 'Route', 'Status', 'Notes'],
      ['Coconut Oil 500ml', '120', 'Manila Hub', 'Packed', ''],
      ['Dried Mango Pack', '85', 'Cebu Port', 'In Transit', ''],
      ['Pineapple Chips', '200', 'Davao WH', 'Delivered', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
    ],
    task: 'Add one new product row with sample marketing/shipping data.',
    validate: (grid) => {
      const hasNewRow = [3, 4, 5, 6, 7].some(
        (row) => cellHasContent(grid, row, 0) && cellHasContent(grid, row, 1),
      )
      return hasNewRow
        ? { ok: true, message: 'Nice — new product row added.' }
        : {
            ok: false,
            message: 'Add a new row with a product name (column A) and units (column B).',
          }
    },
  },
  'formatting-basics': {
    instructions: [
      'Review the campaign tracker layout in the workspace.',
      'Select cell A2 and rename the first campaign.',
      'Use the formula bar or double-click the cell to edit.',
    ],
    initialData: [
      ['Campaign', 'Channel', 'Spend (₱)', 'Leads', 'Conv. Rate'],
      ['Summer Export Push', 'Email', '15000', '320', '4.2%'],
      ['Port Promo Q2', 'Social', '22000', '890', '2.8%'],
      ['Trade Fair Booth', 'Events', '45000', '150', '6.1%'],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
    ],
    task: 'Rename the first campaign to match your team’s current initiative.',
    validate: (grid) => {
      const value = getCellRawValue(grid, 1, 0).trim()
      const changed = value.length > 0 && value !== 'Summer Export Push'
      return changed
        ? { ok: true, message: 'Campaign name updated.' }
        : {
            ok: false,
            message: 'Change the campaign name in cell A2 to something other than “Summer Export Push”.',
          }
    },
  },
  'sum-formulas': {
    instructions: [
      'Units shipped are listed in column B (rows 2–4).',
      'Select cell B6, then type = and click the source cells to build the SUM range reference.',
      'Example: =SUM(B2:B4)',
    ],
    initialData: [
      ['Shipment ID', 'Units', 'Weight (kg)', 'Zone', ''],
      ['SH-001', '45', '12', 'North', ''],
      ['SH-002', '30', '8', 'South', ''],
      ['SH-003', '25', '6', 'East', ''],
      ['', '', '', '', ''],
      ['Total Units', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
    ],
    task: 'Enter =SUM(B2:B4) in B6 to calculate total shipped units.',
    validate: (grid) => {
      const formula = getCellRawValue(grid, 5, 1).trim().toUpperCase()
      if (!formula.startsWith('=SUM(')) {
        return { ok: false, message: 'Enter a SUM formula in cell B6 (e.g. =SUM(B2:B4)).' }
      }
      const result = evaluateFormula(getCellRawValue(grid, 5, 1), grid)
      if (result !== '100') {
        return { ok: false, message: 'Formula should total the units in B2:B4 (expected 100).' }
      }
      return { ok: true, message: 'SUM formula looks correct.' }
    },
  },
  'average-formulas': {
    instructions: [
      'Delivery times (days) are in column C (rows 2–4).',
      'Select cell C6, then type = and click the source cells to build the AVERAGE range reference.',
      'Example: =AVERAGE(C2:C4)',
    ],
    initialData: [
      ['Route', 'Carrier', 'Days', 'On Time?', ''],
      ['MNL → SGN', 'FastFreight', '4', 'Yes', ''],
      ['CEB → TPE', 'PacificLink', '6', 'Yes', ''],
      ['DVO → LAX', 'GlobalShip', '9', 'No', ''],
      ['', '', '', '', ''],
      ['Avg Days', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
    ],
    task: 'Enter =AVERAGE(C2:C4) in C6.',
    validate: (grid) => {
      const formula = getCellRawValue(grid, 5, 2).trim().toUpperCase()
      if (!formula.startsWith('=AVERAGE(')) {
        return { ok: false, message: 'Enter an AVERAGE formula in cell C6 (e.g. =AVERAGE(C2:C4)).' }
      }
      const result = evaluateFormula(getCellRawValue(grid, 5, 2), grid)
      if (result !== '6.333333333333333' && result !== '6.333333333333334') {
        const numeric = Number(result)
        if (Number.isNaN(numeric) || Math.abs(numeric - 19 / 3) > 0.01) {
          return {
            ok: false,
            message: 'Formula should average the days in C2:C4 (expected ~6.33).',
          }
        }
      }
      return { ok: true, message: 'AVERAGE formula looks correct.' }
    },
  },
  'mini-project': {
    instructions: [
      'Build a weekly summary using the sample data provided.',
      'Add at least one SUM formula and one AVERAGE formula.',
      'Place totals in the “Totals / Avg” row (row 6).',
    ],
    initialData: [
      ['Week', 'Spend (₱)', 'Units Out', 'Returns', 'Net'],
      ['W1', '18000', '340', '12', ''],
      ['W2', '21000', '410', '8', ''],
      ['W3', '19500', '385', '15', ''],
      ['', '', '', '', ''],
      ['Totals / Avg', '', '', '', ''],
      ['', '', '', '', ''],
      ['', '', '', '', ''],
    ],
    task: 'Add at least one SUM formula and one AVERAGE formula to summarize the week.',
    validate: (grid) => {
      const hasSum = gridHasFormula(grid, 'SUM')
      const hasAvg = gridHasFormula(grid, 'AVERAGE')
      if (!hasSum || !hasAvg) {
        return {
          ok: false,
          message: 'Include both a SUM and an AVERAGE formula somewhere in your sheet.',
        }
      }
      return { ok: true, message: 'Weekly summary formulas added.' }
    },
  },
}
