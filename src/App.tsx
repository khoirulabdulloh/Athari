import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import MakerPage from './pages/MakerPage'
import PassPage from './pages/PassPage'
import TrailPage from './pages/TrailPage'
import OnboardingPage from './pages/OnboardingPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="maker/:id" element={<MakerPage />} />
        <Route path="pass" element={<PassPage />} />
        <Route path="trail" element={<TrailPage />} />
        <Route path="onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
