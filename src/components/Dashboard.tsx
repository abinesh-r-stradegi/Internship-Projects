import { useState } from 'react'
import type { TrackerData } from '../types'
import { usePersistentState } from '../storage'
import { exportToExcel } from '../exportExcel'
import { formatDate, internshipProgress } from '../dates'
import TimelineBar from './TimelineBar'
import DailyLog from './DailyLog'

interface Props {
  data: TrackerData
  onChange: (d: TrackerData) => void
  onReset: () => void
  onExit: () => void
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'monthly', label: 'Monthly progress' },
  { id: 'learning', label: 'Learning' },
  { id: 'log', label: 'Daily log' },
  { id: 'leave', label: 'Leave' },
  { id: 'goals', label: 'Goals' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function Dashboard({ data, onChange, onReset, onExit }: Props) {
  // Active tab is per-session, so it lives in sessionStorage.
  const [tab, setTab] = usePersistentState<TabId>('it:tab', 'overview', 'session')
  const [leaveDraft, setLeaveDraft] = useState({ month: '', dates: '', days: '' })
  const { profile } = data
  const p = internshipProgress(profile.startDate, profile.endDate)
  const totalLeave = data.leaves.reduce((s, l) => s + l.days, 0)

  const handleReset = () => {
    if (window.confirm('Restore the original report data? Your edits will be lost.')) onReset()
  }

  const addLeave = (e: React.FormEvent) => {
    e.preventDefault()
    const days = Number(leaveDraft.days)
    if (!leaveDraft.month.trim() || !days) return
    onChange({
      ...data,
      leaves: [
        ...data.leaves,
        { id: `lv${Date.now()}`, month: leaveDraft.month.trim(), dates: leaveDraft.dates.trim(), days },
      ],
    })
    setLeaveDraft({ month: '', dates: '', days: '' })
  }

  const removeLeave = (id: string) =>
    onChange({ ...data, leaves: data.leaves.filter((l) => l.id !== id) })

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={onExit} aria-label="Back to landing page">
          <span className="brand-dot" aria-hidden="true" />
          Internship Tracker
        </button>
        <div className="topbar-actions">
          <button className="btn btn-primary" onClick={() => exportToExcel(data)}>
            Download daily log (Excel)
          </button>
          <button className="btn btn-ghost" onClick={handleReset}>Reset data</button>
        </div>
      </header>

      <nav className="tabs" aria-label="Report sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id ? 'page' : undefined}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === 'overview' && (
          <section>
            <div className="section-head">
              <div>
                <h2>{profile.internName}</h2>
                <p className="muted">{profile.organization} · Reporting period {profile.reportingPeriod}</p>
              </div>
            </div>

            <div className="card">
              <TimelineBar start={profile.startDate} end={profile.endDate} />
            </div>

            <div className="stats">
              <div className="card stat"><span className="stat-value">{p.elapsed}</span><span className="muted">days elapsed of {p.total}</span></div>
              <div className="card stat"><span className="stat-value">{data.logs.length}</span><span className="muted">daily log entries</span></div>
              <div className="card stat"><span className="stat-value">{totalLeave}</span><span className="muted">leave days recorded</span></div>
              <div className="card stat"><span className="stat-value">{data.monthly.length}</span><span className="muted">months reported</span></div>
            </div>

            <div className="card prose">
              <h3>Internship overview</h3>
              <p>{data.overview}</p>
              <p className="muted">
                Runs {formatDate(profile.startDate)} to {formatDate(profile.endDate)}.
              </p>
            </div>
            <div className="card prose">
              <h3>Overall progress</h3>
              <p>{data.progressSummary}</p>
            </div>
            <div className="card prose">
              <h3>Challenges and practical exposure</h3>
              <p>{data.challenges}</p>
            </div>
            <div className="card prose">
              <h3>Conclusion</h3>
              <p>{data.conclusion}</p>
            </div>
          </section>
        )}

        {tab === 'monthly' && (
          <section>
            <div className="section-head"><h2>Monthly progress</h2></div>
            <div className="grid-3">
              {data.monthly.map((m) => (
                <article key={m.id} className="card month">
                  <p className="month-name">{m.month}</p>
                  <h3>{m.title}</h3>
                  <ul>
                    {m.activities.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                  <p className="outcome"><strong>Key outcome.</strong> {m.outcome}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === 'learning' && (
          <section>
            <div className="section-head"><h2>Technical and professional learning</h2></div>
            <div className="grid-3">
              {data.learning.map((l) => (
                <article key={l.id} className="card">
                  <h3>{l.title}</h3>
                  <p className="muted">{l.detail}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === 'log' && (
          <DailyLog logs={data.logs} onChange={(logs) => onChange({ ...data, logs })} />
        )}

        {tab === 'leave' && (
          <section>
            <div className="section-head">
              <div>
                <h2>Leave record</h2>
                <p className="muted">{data.leaveNote}</p>
              </div>
            </div>
            <div className="card table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Month</th><th>Leave dates</th><th>Days</th><th /></tr>
                </thead>
                <tbody>
                  {data.leaves.map((l) => (
                    <tr key={l.id}>
                      <td data-label="Month">{l.month}</td>
                      <td data-label="Leave dates">{l.dates || '-'}</td>
                      <td data-label="Days">{l.days}</td>
                      <td>
                        <button className="btn btn-danger" onClick={() => removeLeave(l.id)}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr><td data-label="Month"><strong>Total</strong></td><td /><td data-label="Days"><strong>{totalLeave}</strong></td><td /></tr>
                </tfoot>
              </table>
            </div>

            <form className="card log-form" onSubmit={addLeave}>
              <label className="grow">
                Month
                <input value={leaveDraft.month} onChange={(e) => setLeaveDraft({ ...leaveDraft, month: e.target.value })} placeholder="December 2026" required />
              </label>
              <label className="grow">
                Leave dates
                <input value={leaveDraft.dates} onChange={(e) => setLeaveDraft({ ...leaveDraft, dates: e.target.value })} placeholder="24, 25" />
              </label>
              <label>
                Days
                <input type="number" min={1} value={leaveDraft.days} onChange={(e) => setLeaveDraft({ ...leaveDraft, days: e.target.value })} required />
              </label>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Add leave</button>
              </div>
            </form>
          </section>
        )}

        {tab === 'goals' && (
          <section>
            <div className="section-head"><h2>Goals for the remaining period</h2></div>
            <ol className="goals">
              {data.goals.map((g) => (
                <li key={g} className="card">{g}</li>
              ))}
            </ol>
          </section>
        )}
      </main>

      <footer className="footer">
        Saved in this browser. Edits stay after you close the tab.
      </footer>
    </div>
  )
}
