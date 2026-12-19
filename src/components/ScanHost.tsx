import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useMakers } from '../data/repository'
import ScanOverlay from './ScanOverlay'
import ScannerDialog from './ScannerDialog'

const ScanContext = createContext<{ openScanner: () => void }>({ openScanner: () => {} })

/** Opens the camera scanner from anywhere (header, bottom bar, Home). Owns the dialog and the demo-scan fallback. */
export function useScanner() {
  return useContext(ScanContext)
}

export default function ScanHost({ children }: { children: ReactNode }) {
  const { approved } = useMakers()
  // Unclaimed listings are real places without an Athari owner: never picked for the demo scan or accepted from a code.
  const makers = useMemo(() => approved.filter((m) => m.listing !== 'unclaimed'), [approved])
  const knownIds = useMemo(() => new Set(makers.map((m) => m.id)), [makers])
  const menuIds = useMemo(() => new Set(approved.map((m) => m.id)), [approved])
  const [open, setOpen] = useState(false)
  const [scanning, setScanning] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  // The dialog now lives in the layout: close it (and so the camera) whenever the page changes, e.g. with the Back button.
  useEffect(() => setOpen(false), [pathname])

  const openScanner = useCallback(() => setOpen(true), [])
  const value = useMemo(() => ({ openScanner }), [openScanner])

  function simulateScan() {
    if (scanning) return
    setScanning(true)
    timer.current = window.setTimeout(() => {
      setScanning(false)
      const pick = makers[Math.floor(Math.random() * makers.length)]
      if (pick) navigate(`/maker/${pick.id}?src=booth`)
    }, 1600)
  }

  return (
    <ScanContext.Provider value={value}>
      {children}
      {scanning && <ScanOverlay />}
      {open && (
        <ScannerDialog
          knownIds={knownIds}
          menuIds={menuIds}
          onClose={() => setOpen(false)}
          onDemo={() => {
            setOpen(false)
            simulateScan()
          }}
        />
      )}
    </ScanContext.Provider>
  )
}
