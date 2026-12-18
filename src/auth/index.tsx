import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LocalAuthService } from './localAuth'
import type { AuthResult, AuthService, RegisterInput } from './types'
import type { PublicUser, Role } from '../types'
import { useI18n } from '../i18n'
import { useStore } from '../store'

// Swap this one line for a Supabase-backed AuthService when a real backend exists.
const service: AuthService = new LocalAuthService()

interface AuthContextValue {
  /** False until demo accounts have been seeded and the session restored. */
  ready: boolean
  user: PublicUser | null
  users: PublicUser[]
  login: (email: string, password: string) => Promise<AuthResult<PublicUser>>
  register: (input: RegisterInput) => Promise<AuthResult<PublicUser>>
  logout: () => void
  changePassword: (current: string, next: string, confirm: string) => Promise<AuthResult>
  setDisabled: (userId: string, disabled: boolean) => AuthResult
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    void service.init().then(() => alive && setReady(true))
    return () => {
      alive = false
    }
  }, [])
  const user = useSyncExternalStore(service.subscribe, service.getUser)
  const users = useSyncExternalStore(service.subscribe, service.listUsers)
  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      user,
      users,
      login: (e, p) => service.login(e, p),
      register: (i) => service.register(i),
      logout: () => service.logout(),
      changePassword: (c, n, f) => service.changePassword(c, n, f),
      setDisabled: (id, d) => service.setDisabled(id, d),
    }),
    [ready, user, users],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

export const dashboardPath = (role: Role): string => `/dashboard/${role}`

/** Route guard. Logged-out visitors go to /login?next=..., wrong roles go to their own dashboard. */
export function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { ready, user } = useAuth()
  const { t } = useI18n()
  const { pathname, search } = useLocation()
  if (!ready) return <p role="status" className="py-16 text-center text-ink-soft">{t('auth.loading')}</p>
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(pathname + search)}`} replace />
  if (!roles.includes(user.role)) return <Navigate to={dashboardPath(user.role)} replace />
  return <>{children}</>
}

/** Leaves the current page first, then logs out, so a protected page does not bounce the visitor to /login. */
export function useLogout(): () => void {
  const { logout } = useAuth()
  const { notify } = useStore()
  const { t } = useI18n()
  const navigate = useNavigate()
  return () => {
    navigate('/')
    window.setTimeout(() => {
      logout()
      notify(t('toast.loggedOut'))
    }, 50)
  }
}
