export interface Profile {
  internName: string
  organization: string
  startDate: string // ISO yyyy-mm-dd
  endDate: string
  reportingPeriod: string
}

export interface MonthlyProgress {
  id: string
  month: string
  title: string
  activities: string[]
  outcome: string
}

export interface LearningItem {
  id: string
  title: string
  detail: string
}

export interface LeaveRecord {
  id: string
  month: string
  dates: string
  days: number
}

export interface LogEntry {
  id: string
  date: string // ISO yyyy-mm-dd
  tasks: string
  people: string
}

export interface TrackerData {
  profile: Profile
  overview: string
  monthly: MonthlyProgress[]
  learning: LearningItem[]
  challenges: string
  leaves: LeaveRecord[]
  leaveNote: string
  progressSummary: string
  goals: string[]
  conclusion: string
  logs: LogEntry[]
}
