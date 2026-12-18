import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { getMakerById, isPublic, placeOrder as repoPlaceOrder } from './data/repository'
import type { Actor } from './data/repository'
import { useI18n } from './i18n'
import { isArray, loadJson, saveJson } from './lib/storage'
import type { BagLine, Emirate, PlacedOrder, ToastMessage } from './types'

const KEYS = {
  saved: 'athari.saved',
  bag: 'athari.bag',
}

interface Store {
  saved: string[]
  isSaved: (makerId: string) => boolean
  toggleSaved: (makerId: string) => void
  saveMaker: (makerId: string) => boolean
  removeSaved: (makerId: string) => void

  bag: BagLine[]
  bagCount: number
  bagTotal: number
  addToBag: (makerId: string, productId: string, qty: number) => void
  setQty: (makerId: string, productId: string, qty: number) => void
  removeLine: (makerId: string, productId: string) => void

  /** Places the device bag as an order for the signed-in customer. Returns null if not allowed. */
  placeOrder: (actor: Actor | null, info: { customer: string; phone: string; emirate: Emirate }) => PlacedOrder | null

  bagOpen: boolean
  openBag: () => void
  closeBag: () => void

  toasts: ToastMessage[]
  notify: (text: string) => void
  dismissToast: (id: number) => void
}

const StoreContext = createContext<Store | null>(null)

function productOf(makerId: string, productId: string) {
  const maker = getMakerById(makerId)
  const product = maker?.products.find((p) => p.id === productId)
  return isPublic(maker) && product ? { maker, product } : null
}

const isStringArray = (v: unknown): v is string[] => isArray(v) && v.every((x) => typeof x === 'string')
const isBag = (v: unknown): v is BagLine[] =>
  isArray(v) &&
  v.every(
    (x) =>
      typeof x === 'object' &&
      x !== null &&
      typeof (x as BagLine).makerId === 'string' &&
      typeof (x as BagLine).productId === 'string' &&
      Number.isFinite((x as BagLine).qty),
  )
export function StoreProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const [saved, setSaved] = useState<string[]>(() => loadJson(KEYS.saved, [], isStringArray).filter((id) => isPublic(getMakerById(id))))
  const [bag, setBag] = useState<BagLine[]>(() => loadJson(KEYS.bag, [], isBag).filter((l) => productOf(l.makerId, l.productId)))
  const [bagOpen, setBagOpen] = useState(false)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const toastId = useRef(0)
  const savedRef = useRef(saved)

  useEffect(() => {
    savedRef.current = saved
    saveJson(KEYS.saved, saved)
  }, [saved])
  useEffect(() => {
    saveJson(KEYS.bag, bag)
  }, [bag])

  const openBag = useCallback(() => setBagOpen(true), [])
  const closeBag = useCallback(() => setBagOpen(false), [])
  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const notify = useCallback(
    (text: string) => {
      const id = ++toastId.current
      setToasts([{ id, text }])
      window.setTimeout(() => dismissToast(id), 2500)
    },
    [dismissToast],
  )

  const saveMaker = useCallback((makerId: string) => {
    if (savedRef.current.includes(makerId)) return false
    setSaved((s) => [...s, makerId])
    return true
  }, [])
  const removeSaved = useCallback((makerId: string) => setSaved((s) => s.filter((id) => id !== makerId)), [])
  const toggleSaved = useCallback(
    (makerId: string) => {
      if (savedRef.current.includes(makerId)) {
        removeSaved(makerId)
        notify(t('toast.removedPass'))
      } else {
        saveMaker(makerId)
        notify(t('toast.savedPass'))
      }
    },
    [notify, removeSaved, saveMaker, t],
  )

  const addToBag = useCallback((makerId: string, productId: string, qty: number) => {
    if (!productOf(makerId, productId) || qty < 1) return
    setBag((b) => {
      const existing = b.find((l) => l.makerId === makerId && l.productId === productId)
      if (existing) {
        return b.map((l) => (l === existing ? { ...l, qty: Math.min(99, l.qty + qty) } : l))
      }
      return [...b, { makerId, productId, qty: Math.min(99, qty) }]
    })
    setBagOpen(true)
  }, [])
  const setQty = useCallback((makerId: string, productId: string, qty: number) => {
    const next = Math.max(1, Math.min(99, Math.floor(qty) || 1))
    setBag((b) => b.map((l) => (l.makerId === makerId && l.productId === productId ? { ...l, qty: next } : l)))
  }, [])
  const removeLine = useCallback(
    (makerId: string, productId: string) =>
      setBag((b) => b.filter((l) => !(l.makerId === makerId && l.productId === productId))),
    [],
  )

  const bagTotal = useMemo(
    () => bag.reduce((sum, l) => sum + (productOf(l.makerId, l.productId)?.product.priceAed ?? 0) * l.qty, 0),
    [bag],
  )
  const bagCount = useMemo(() => bag.reduce((n, l) => n + l.qty, 0), [bag])

  const placeOrder = useCallback(
    (actor: Actor | null, info: { customer: string; phone: string; emirate: Emirate }) => {
      const res = repoPlaceOrder(actor, { ...info, lines: bag })
      if (!res.ok) return null
      setBag([])
      return res.value
    },
    [bag],
  )

  const value = useMemo<Store>(
    () => ({
      saved,
      isSaved: (id) => saved.includes(id),
      toggleSaved,
      saveMaker,
      removeSaved,
      bag,
      bagCount,
      bagTotal,
      addToBag,
      setQty,
      removeLine,
      placeOrder,
      bagOpen,
      openBag,
      closeBag,
      toasts,
      notify,
      dismissToast,
    }),
    [saved, toggleSaved, saveMaker, removeSaved, bag, bagCount, bagTotal, addToBag, setQty, removeLine, placeOrder, bagOpen, openBag, closeBag, toasts, notify, dismissToast],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): Store {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
