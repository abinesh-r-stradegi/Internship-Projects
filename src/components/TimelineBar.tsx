import { formatDate, internshipProgress } from '../dates'

interface Props {
  start: string
  end: string
}

export default function TimelineBar({ start, end }: Props) {
  const p = internshipProgress(start, end)
  return (
    <div className="timeline" role="group" aria-label="Internship progress">
      <div className="timeline-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.percent}>
        <div className="timeline-fill" style={{ width: `${p.percent}%` }} />
        <div className="timeline-marker" style={{ left: `${p.percent}%` }}>
          <span>Day {p.elapsed}</span>
        </div>
      </div>
      <div className="timeline-ends">
        <span>{formatDate(start)}</span>
        <span>{p.remaining} days left</span>
        <span>{formatDate(end)}</span>
      </div>
    </div>
  )
}
