import { useCallback, useEffect, useState } from 'react'

export type StorageKind = 'local' | 'session'

function getStore(kind: StorageKind): Storage | null {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage
  } catch {
    return null // storage blocked (private mode, etc.)
  }
}

function read<T>(kind: StorageKind, key: string, fallback: T): T {
  const store = getStore(kind)
  if (!store) return fallback
  try {
    const raw = store.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

function write<T>(kind: StorageKind, key: string, value: T) {
  const store = getStore(kind)
  if (!store) return
  try {
    store.setItem(key, JSON.stringify(value))
  } catch {
    /* quota exceeded or blocked: keep working in memory */
  }
}

/** useState that persists to localStorage (default) or sessionStorage. */
export function usePersistentState<T>(
  key: string,
  initial: T,
  kind: StorageKind = 'local',
) {
  const [value, setValue] = useState<T>(() => read(kind, key, initial))

  useEffect(() => {
    write(kind, key, value)
  }, [kind, key, value])

  const reset = useCallback(() => setValue(initial), [initial])
  return [value, setValue, reset] as const
}
