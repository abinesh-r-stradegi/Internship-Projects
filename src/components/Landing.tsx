import type { TrackerData } from '../types'
import TimelineBar from './TimelineBar'
import { internshipProgress } from '../dates'

interface Props {
  data: TrackerData
  onEnter: () => void
}

export default function Landing({ data, onEnter }: Props) {
  const { profile, logs, leaves } = data
  const p = internshipProgress(profile.startDate, profile.endDate)
  const leaveDays = leaves.reduce((s, l) => s + l.days, 0)

  return (
    <main className="landing">
      <section className="landing-inner">
        <p className="landing-who">
          {profile.internName} at {profile.organization}
        </p>
        <h1 className="landing-title">
          Nine months of learning on a live application.
        </h1>
        <p className="landing-lead">
          Your internship report in one place: monthly progress, the daily log,
          leave record and goals. Edit anything, and download it all as Excel.
        </p>

        <TimelineBar start={profile.startDate} end={profile.endDate} />

        <div className="landing-actions">
          <button className="btn btn-primary btn-lg" onClick={onEnter} autoFocus>
            Open my report
          </button>
          <span className="landing-meta">
            {p.percent}% complete · {logs.length} daily entries · {leaveDays} leave days
          </span>
        </div>
      </section>
    </main>
  )
}
