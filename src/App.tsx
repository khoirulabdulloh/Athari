import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireRole, dashboardPath, useAuth } from './auth'
import Layout from './components/Layout'
import { useI18n } from './i18n'
import AccountPage from './pages/AccountPage'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import MakerPage from './pages/MakerPage'
import MakersPage from './pages/MakersPage'
import MenuPage from './pages/MenuPage'
import PassPage from './pages/PassPage'
import RegisterPage from './pages/RegisterPage'
import TrailPage from './pages/TrailPage'
import OnboardingPage from './pages/OnboardingPage'
import NotFound from './pages/NotFound'
import AdminDashboard from './pages/dashboard/AdminDashboard'
import CustomerDashboard from './pages/dashboard/CustomerDashboard'
import MakerDashboard from './pages/dashboard/MakerDashboard'

/** /dashboard sends each role to its own dashboard. */
function DashboardIndex() {
  const { ready, user } = useAuth()
  const { t } = useI18n()
  if (!ready) return <p role="status" className="py-16 text-center text-ink-soft">{t('auth.loading')}</p>
  return <Navigate to={user ? dashboardPath(user.role) : '/login?next=%2Fdashboard'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="makers" element={<MakersPage />} />
        <Route path="maker/:id" element={<MakerPage />} />
        <Route path="menu/:id" element={<MenuPage />} />
        <Route path="pass" element={<PassPage />} />
        <Route path="trail" element={<TrailPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="account" element={<RequireRole roles={['customer', 'maker', 'admin']}><AccountPage /></RequireRole>} />
        <Route path="dashboard" element={<DashboardIndex />} />
        <Route path="dashboard/customer" element={<RequireRole roles={['customer']}><CustomerDashboard /></RequireRole>} />
        <Route path="dashboard/maker" element={<RequireRole roles={['maker']}><MakerDashboard /></RequireRole>} />
        <Route path="dashboard/admin" element={<RequireRole roles={['admin']}><AdminDashboard /></RequireRole>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
