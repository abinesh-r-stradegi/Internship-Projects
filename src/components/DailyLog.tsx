import { useMemo, useState } from 'react'
import type { LogEntry } from '../types'
import { formatDate, todayISO, weekday } from '../dates'
import LogForm from './LogForm'

interface Props {
  logs: LogEntry[]
  onChange: (logs: LogEntry[]) => void
}

const PENDING = 'to be updated'

export default function DailyLog({ logs, onChange }: Props) {
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...logs]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((l) => !q || `${l.tasks} ${l.people} ${formatDate(l.date)}`.toLowerCase().includes(q))
  }, [logs, query])

  const save = (id: string, value: Omit<LogEntry, 'id'>) => {
    onChange(logs.map((l) => (l.id === id ? { ...l, ...value } : l)))
    setEditingId(null)
  }

  const add = (value: Omit<LogEntry, 'id'>) => {
    onChange([...logs, { id: `d${Date.now()}`, ...value }])
    setAdding(false)
  }

  const remove = (id: string) => {
    if (window.confirm('Delete this log entry?')) onChange(logs.filter((l) => l.id !== id))
  }

  return (
    <section>
      <div className="section-head">
        <div>
          <h2>Daily log</h2>
          <p className="muted">{logs.length} entries, newest first. Weekends are skipped.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setAdding((v) => !v)}>
          {adding ? 'Close form' : 'Add entry'}
        </button>
      </div>

      {adding && (
        <div className="card">
          <LogForm
            initial={{ date: todayISO(), tasks: '', people: '' }}
            submitLabel="Save entry"
            onSubmit={add}
            onCancel={() => setAdding(false)}
          />
        </div>
      )}

      <input
        className="search"
        type="search"
        placeholder="Search tasks, people or dates"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search the daily log"
      />

      {visible.length === 0 && <p className="empty">No entries match. Clear the search or add a new entry.</p>}

      <ul className="log-list">
        {visible.map((l) => {
          const pending = l.tasks.trim().toLowerCase() === PENDING
          return (
            <li key={l.id} className={`card log-item${pending ? ' pending' : ''}`}>
              {editingId === l.id ? (
                <LogForm
                  initial={{ date: l.date, tasks: l.tasks, people: l.people }}
                  submitLabel="Save changes"
                  onSubmit={(v) => save(l.id, v)}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                <>
                  <div className="log-date">
                    <strong>{formatDate(l.date)}</strong>
                    <span className="muted">{weekday(l.date)}</span>
                  </div>
                  <div className="log-body">
                    <p>{l.tasks}</p>
                    <p className="muted">Discussed with: {l.people || 'No one recorded'}</p>
                  </div>
                  <div className="log-actions">
                    <button className="btn btn-ghost" onClick={() => setEditingId(l.id)}>
                      {pending ? 'Fill in' : 'Edit'}
                    </button>
                    <button className="btn btn-danger" onClick={() => remove(l.id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
