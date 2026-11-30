const DAY = 24 * 60 * 60 * 1000

export function parseISO(iso: string): Date {
  return new Date(`${iso}T00:00:00`)
}

export function formatDate(iso: string): string {
  return parseISO(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function weekday(iso: string): string {
  return parseISO(iso).toLocaleDateString('en-GB', { weekday: 'long' })
}

export function todayISO(): string {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function internshipProgress(startISO: string, endISO: string) {
  const start = parseISO(startISO).getTime()
  const end = parseISO(endISO).getTime()
  const now = parseISO(todayISO()).getTime()
  const total = Math.round((end - start) / DAY) + 1
  const elapsed = Math.min(total, Math.max(0, Math.round((now - start) / DAY) + 1))
  return {
    total,
    elapsed,
    remaining: total - elapsed,
    percent: Math.round((elapsed / total) * 100),
  }
}
