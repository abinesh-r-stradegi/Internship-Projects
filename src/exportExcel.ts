import * as XLSX from 'xlsx'
import type { TrackerData } from './types'
import { formatDate, weekday } from './dates'

/** Exports only the daily log, oldest entry first, as a single-sheet Excel file. */
export function exportToExcel(data: TrackerData) {
  const sorted = [...data.logs].sort((a, b) => a.date.localeCompare(b.date))

  const rows: (string | number)[][] = [
    ['Date', 'Day', 'Tasks completed', 'People informed / discussed'],
    ...sorted.map((l) => [formatDate(l.date), weekday(l.date), l.tasks, l.people]),
  ]

  const ws = XLSX.utils.aoa_to_sheet(rows)
  ws['!cols'] = [{ wch: 20 }, { wch: 14 }, { wch: 80 }, { wch: 40 }]

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Daily Log')
  XLSX.writeFile(wb, 'Internship_Daily_Log.xlsx')
}
