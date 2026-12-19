import { useSyncExternalStore } from 'react'
import { loadJson, saveJson } from './storage'
import { getMakerById, isPublic } from '../data/repository'
import { getPlace } from '../data/places'

/** One stop of the visitor's own trail: a maker or a place, by id. Stored only in this browser. */
export type MyStop = { k: 'm' | 'p'; id: string }

const KEY = 'athari.mytrail.v1'
export const MAX_STOPS = 10 // Google Maps accepts an origin, a destination and up to 8 waypoints on its directions link.

const isStop = (v: unknown): v is MyStop =>
  !!v && typeof v === 'object' && ((v as MyStop).k === 'm' || (v as MyStop).k === 'p') && typeof (v as MyStop).id === 'string' && /^[a-z0-9-]{1,80}$/.test((v as MyStop).id)
const isList = (v: unknown): v is unknown[] => Array.isArray(v)

/** True when the stop still exists: makers must be public, places must be in the place list. */
export const stopExists = (s: MyStop): boolean => (s.k === 'm' ? isPublic(getMakerById(s.id)) : !!getPlace(s.id))
const same = (a: MyStop, b: MyStop) => a.k === b.k && a.id === b.id

function clean(list: MyStop[]): MyStop[] {
  const out: MyStop[] = []
  for (const s of list) if (stopExists(s) && !out.some((o) => same(o, s))) out.push(s)
  return out.slice(0, MAX_STOPS)
}

let state: MyStop[] = []
let loaded = false
const listeners = new Set<() => void>()

function ensure() {
  if (!loaded) {
    loaded = true
    // Entries that are not a valid stop are dropped one by one, so one bad entry never loses the whole trail.
    state = clean(loadJson<unknown[]>(KEY, [], isList).filter(isStop))
  }
}
function commit(next: MyStop[]): boolean {
  const cleaned = clean(next)
  if (!saveJson(KEY, cleaned)) return false
  state = cleaned
  listeners.forEach((l) => l())
  return true
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
const snapshot = () => {
  ensure()
  return state
}

export type AddResult = 'added' | 'duplicate' | 'full' | 'failed'

export const myTrail = {
  add(s: MyStop): AddResult {
    ensure()
    if (state.some((o) => same(o, s))) return 'duplicate'
    if (state.length >= MAX_STOPS) return 'full'
    return commit([...state, s]) ? 'added' : 'failed'
  },
  remove(s: MyStop) {
    ensure()
    commit(state.filter((o) => !same(o, s)))
  },
  move(index: number, dir: -1 | 1) {
    ensure()
    const j = index + dir
    if (index < 0 || j < 0 || index >= state.length || j >= state.length) return
    const next = [...state]
    ;[next[index], next[j]] = [next[j], next[index]]
    commit(next)
  },
  replace(list: MyStop[]) {
    ensure()
    return commit(list)
  },
  clear() {
    ensure()
    commit([])
  },
}

export function useMyTrail(): MyStop[] {
  return useSyncExternalStore(subscribe, snapshot)
}
