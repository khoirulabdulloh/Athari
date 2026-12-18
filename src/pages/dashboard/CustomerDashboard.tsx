import { Link } from 'react-router-dom'
import { Compass, ShoppingBag, Store, Ticket } from 'lucide-react'
import { useAuth } from '../../auth'
import { useMakers, useOrders } from '../../data/repository'
import { useI18n, usePageTitle } from '../../i18n'
import { useStore } from '../../store'
import MakerCard from '../../components/MakerCard'
import { MyReviews } from '../../components/Reviews'
import OrderHistory from '../../components/OrderHistory'

export default function CustomerDashboard() {
  const { t, displayName } = useI18n()
  usePageTitle(t('dash.customer.title'))
  const { user } = useAuth()
  const { saved } = useStore()
  const { all } = useMakers()
  const orders = useOrders().filter((o) => o.customerId === user?.id)
  const savedMakers = saved.map((id) => all.find((m) => m.id === id)).filter((m) => m && m.status === 'approved')
  const link = 'inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-palm-700 px-4 text-sm font-semibold text-palm-700 hover:bg-soft'

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-bold">{t('dash.customer.title')}</h1>
        <p className="mt-1 text-ink-soft">{t('dash.customer.lead', { name: user ? displayName(user) : '' })}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link to="/makers" className={link}><Store size={18} aria-hidden="true" /> {t('nav.makers')}</Link>
          <Link to="/pass" className={link}><Ticket size={18} aria-hidden="true" /> {t('nav.pass')}</Link>
          <Link to="/trail" className={link}><Compass size={18} aria-hidden="true" /> {t('nav.trail')}</Link>
        </div>
      </header>

      <section aria-labelledby="my-orders-h" className="space-y-3">
        <h2 id="my-orders-h" className="font-display text-2xl font-bold">{t('dash.orders.mine')}</h2>
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ctrl p-8 text-center">
            <ShoppingBag className="mx-auto mb-2 text-terra-600" size={32} aria-hidden="true" />
            <p className="font-semibold">{t('dash.orders.none')}</p>
            <p className="text-sm text-ink-soft">{t('dash.orders.noneHint')}</p>
          </div>
        ) : (
          <OrderHistory orders={orders} />
        )}
      </section>

      <section aria-labelledby="my-reviews-h" className="space-y-3">
        <h2 id="my-reviews-h" className="font-display text-2xl font-bold">{t('dash.customer.reviews')}</h2>
        {user && <MyReviews actor={{ id: user.id, role: user.role }} />}
      </section>

      <section aria-labelledby="my-saved-h" className="space-y-3">
        <h2 id="my-saved-h" className="font-display text-2xl font-bold">{t('pass.saved', { n: savedMakers.length })}</h2>
        {savedMakers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-ctrl p-6 text-center text-sm text-ink-soft">{t('pass.noSavedHint')}</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedMakers.map((m) => m && <MakerCard key={m.id} maker={m} />)}
          </ul>
        )}
      </section>
    </div>
  )
}
