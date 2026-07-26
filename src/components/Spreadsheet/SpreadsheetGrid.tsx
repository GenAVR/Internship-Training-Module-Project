import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { LocaleType, createUniver, mergeLocales } from '@univerjs/presets'
import { UniverSheetsCorePreset } from '@univerjs/preset-sheets-core'
import UniverPresetSheetsCoreEnUS from '@univerjs/preset-sheets-core/locales/en-US'

import '@univerjs/preset-sheets-core/lib/index.css'

export interface SpreadsheetGridHandle {
  getGrid: () => string[][]
}

interface SpreadsheetGridProps {
  initialData?: string[][]
  rows?: number
  cols?: number
  readOnly?: boolean
}

type UniverCellData = {
  v?: string | number | boolean
  f?: string
  t?: number
  si?: string
  custom?: Record<string, unknown>
}

type UniverSheetData = {
  id: string
  name: string
  tabColor: string
  hidden: 0 | 1
  freeze: { startRow: number; startColumn: number; ySplit: number; xSplit: number }
  rowCount: number
  columnCount: number
  defaultColumnWidth: number
  defaultRowHeight: number
  mergeData: never[]
  cellData: Record<number, Record<number, UniverCellData>>
  rowData: Record<string, never>
  columnData: Record<string, never>
  rowHeader: { width: number; hidden: 0 | 1 }
  columnHeader: { height: number; hidden: 0 | 1 }
  showGridlines: 0 | 1
  rightToLeft: 0 | 1
  zoomRatio: number
  scrollLeft: number
  scrollTop: number
}

type UniverWorkbookData = {
  id: string
  name: string
  appVersion: string
  locale: LocaleType
  styles: Record<string, unknown>
  sheetOrder: string[]
  sheets: Record<string, UniverSheetData>
}

type UniverAPI = {
  createWorkbook: (data: UniverWorkbookData) => any
  getActiveWorkbook: () => { save: () => UniverWorkbookData; setEditable?: (value: boolean) => void } | null
  dispose: () => void
}

type UniverCreateResult = {
  univerAPI: UniverAPI
}

const WORKBOOK_ID = 'pfrbi-elearning-workbook'
const SHEET_ID = 'pfrbi-elearning-sheet'
const SHEET_NAME = 'Sheet1'

function normalizeInitialData(initialData: string[][] | undefined, rows: number, cols: number) {
  const source = initialData?.length ? initialData : Array.from({ length: rows }, () => Array.from({ length: cols }, () => ''))
  const width = Math.max(cols, ...source.map((row) => row.length))

  return source.map((row) => {
    const nextRow = [...row]
    while (nextRow.length < width) nextRow.push('')
    return nextRow
  })
}

function isPlainNumber(value: string) {
  return /^-?(?:\d+|\d+\.\d+)$/.test(value)
}

function toCellData(value: string): UniverCellData {
  const trimmed = value.trim()

  if (trimmed.startsWith('=')) {
    return { f: trimmed }
  }

  if (trimmed !== '' && isPlainNumber(trimmed)) {
    return { v: Number(trimmed), t: 2 }
  }

  return { v: value, t: 1 }
}

function buildWorkbookData(initialData: string[][], rows: number, cols: number): UniverWorkbookData {
  const cellData: Record<number, Record<number, UniverCellData>> = {}

  initialData.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell.trim() === '') return
      if (!cellData[rowIndex]) {
        cellData[rowIndex] = {}
      }
      cellData[rowIndex][colIndex] = toCellData(cell)
    })
  })

  return {
    id: WORKBOOK_ID,
    name: 'PFRBI E-Learning',
    appVersion: '0.25.1',
    locale: LocaleType.EN_US,
    styles: {},
    sheetOrder: [SHEET_ID],
    sheets: {
      [SHEET_ID]: {
        id: SHEET_ID,
        name: SHEET_NAME,
        tabColor: '',
        hidden: 0,
        freeze: { startRow: -1, startColumn: -1, ySplit: 0, xSplit: 0 },
        rowCount: Math.max(rows, initialData.length, 36),
        columnCount: Math.max(cols, initialData[0]?.length ?? cols, 18),
        defaultColumnWidth: 73,
        defaultRowHeight: 23,
        mergeData: [],
        cellData,
        rowData: {},
        columnData: {},
        rowHeader: { width: 46, hidden: 0 },
        columnHeader: { height: 20, hidden: 0 },
        showGridlines: 1,
        rightToLeft: 0,
        zoomRatio: 1,
        scrollLeft: 0,
        scrollTop: 0,
      },
    },
  }
}

function readCellValue(cell: UniverCellData | undefined) {
  if (!cell) return ''
  if (typeof cell.f === 'string' && cell.f.trim().length > 0) {
    return cell.f.startsWith('=') ? cell.f : `=${cell.f}`
  }

  const value = cell.v
  if (value === undefined || value === null) return ''
  return String(value)
}

function snapshotToGrid(snapshot: UniverWorkbookData) {
  const activeSheetId = snapshot.sheetOrder[0]
  const sheet = snapshot.sheets[activeSheetId]

  if (!sheet) return []

  return Array.from({ length: sheet.rowCount }, (_, rowIndex) =>
    Array.from({ length: sheet.columnCount }, (_, colIndex) => readCellValue(sheet.cellData[rowIndex]?.[colIndex])),
  )
}

const SpreadsheetGrid = forwardRef<SpreadsheetGridHandle, SpreadsheetGridProps>(
  function SpreadsheetGrid({ initialData, rows = 18, cols = 10, readOnly = false }, ref) {
    const containerRef = useRef<HTMLDivElement>(null)
    const univerRef = useRef<UniverCreateResult | null>(null)
    const [isReady, setIsReady] = useState(false)

    const normalizedData = useMemo(
      () => normalizeInitialData(initialData, rows, cols),
      [initialData, rows, cols],
    )

    useImperativeHandle(ref, () => ({
      getGrid: () => {
        const workbook = univerRef.current?.univerAPI.getActiveWorkbook()
        if (!workbook) {
          return normalizedData.map((row) => [...row])
        }

        return snapshotToGrid(workbook.save())
      },
    }))

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      setIsReady(false)

      const { univerAPI } = createUniver({
        locale: LocaleType.EN_US,
        locales: {
          [LocaleType.EN_US]: mergeLocales([UniverPresetSheetsCoreEnUS]),
        },
        presets: [
          UniverSheetsCorePreset({
            container,
          }),
        ],
      }) as UniverCreateResult

      univerRef.current = { univerAPI }
      const workbook = univerAPI.createWorkbook(buildWorkbookData(normalizedData, rows, cols))
      if (readOnly) {
        workbook?.setEditable?.(false)
      }
      setIsReady(true)

      return () => {
        univerRef.current = null
        univerAPI.dispose()
      }
    }, [cols, normalizedData, readOnly, rows])

    return (
      <div className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border border-brand-600 bg-brand-900">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-brand-700 bg-brand-800/80 px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent-cyan">Spreadsheet workspace</p>
            <p className="mt-1 text-xs text-slate-400">Powered by Univer via npm packages</p>
          </div>
          <div className="rounded-full border border-brand-600 bg-brand-950 px-3 py-1 text-xs text-slate-400">
            Default toolbar · formula bar · menus · drag selection
          </div>
        </div>

        <div className="relative min-h-0 flex-1 bg-brand-950">
          <div ref={containerRef} className="univer-workspace absolute inset-0 h-full w-full" />
          {!isReady && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-400">
              Loading spreadsheet workspace...
            </div>
          )}
        </div>
      </div>
    )
  },
)

export default SpreadsheetGrid