import { useState } from 'react'
import type { LogEntry } from '../types'

interface Props {
  initial: Omit<LogEntry, 'id'>
  submitLabel: string
  onSubmit: (value: Omit<LogEntry, 'id'>) => void
  onCancel?: () => void
}

export default function LogForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [draft, setDraft] = useState(initial)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.date || !draft.tasks.trim()) return
    onSubmit({ ...draft, tasks: draft.tasks.trim(), people: draft.people.trim() })
  }

  return (
    <form className="log-form" onSubmit={submit}>
      <label>
        Date
        <input
          type="date"
          value={draft.date}
          onChange={(e) => setDraft({ ...draft, date: e.target.value })}
          required
        />
      </label>
      <label className="grow">
        Tasks completed
        <textarea
          rows={2}
          value={draft.tasks}
          onChange={(e) => setDraft({ ...draft, tasks: e.target.value })}
          required
        />
      </label>
      <label className="grow">
        People informed / discussed
        <input
          type="text"
          value={draft.people}
          onChange={(e) => setDraft({ ...draft, people: e.target.value })}
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  )
}
