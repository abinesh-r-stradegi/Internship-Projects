import { seedData } from './data'
import { usePersistentState } from './storage'
import type { TrackerData } from './types'
import Landing from './components/Landing'
import Dashboard from './components/Dashboard'

export default function App() {
  // Landing flag lives in sessionStorage: every new browser session starts on the landing page.
  const [entered, setEntered] = usePersistentState<boolean>('it:entered', false, 'session')
  // Report data lives in localStorage so edits survive reloads and restarts.
  const [data, setData, resetData] = usePersistentState<TrackerData>('it:data', seedData, 'local')

  if (!entered) return <Landing data={data} onEnter={() => setEntered(true)} />

  return (
    <Dashboard
      data={data}
      onChange={setData}
      onReset={resetData}
      onExit={() => setEntered(false)}
    />
  )
}
