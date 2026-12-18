import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { useI18n } from '../i18n'
import { getMakerById } from '../data/repository'
import Dialog from './Dialog'
import QtyStepper from './QtyStepper'

export default function BagDrawer() {
  const { bagOpen, closeBag, bag, bagTotal, setQty, removeLine } = useStore()
  const { t, tr, formatPrice } = useI18n()
  if (!bagOpen) return null

  return (
    <Dialog title={t('bag.title')} variant="drawer" onClose={closeBag}>
      <div className="flex-1 overflow-y-auto p-4">
        {bag.length === 0 ? (
          <div className="py-12 text-center text-ink-soft">
            <ShoppingBag className="mx-auto mb-3" size={36} aria-hidden="true" />
            <p className="font-semibold text-ink">{t('bag.empty')}</p>
            <p className="text-sm">{t('bag.emptyHint')}</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {bag.map((line) => {
              const maker = getMakerById(line.makerId)
              const product = maker?.products.find((p) => p.id === line.productId)
              if (!maker || !product) return null
              return (
                <li key={`${line.makerId}-${line.productId}`} className="rounded-xl border border-line bg-white p-3">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-semibold">{tr(product.name)}</p>
                      <p className="text-xs text-ink-soft">{t('bag.from', { unit: tr(product.unit), maker: tr(maker.name) })}</p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-semibold">{formatPrice(product.priceAed * line.qty)}</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <QtyStepper
                      label={t('qty.label', { name: tr(product.name) })}
                      value={line.qty}
                      onChange={(q) => setQty(line.makerId, line.productId, q)}
                    />
                    <button
                      type="button"
                      onClick={() => removeLine(line.makerId, line.productId)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-terra-700 hover:bg-soft"
                      aria-label={t('common.removeItem', { name: tr(product.name) })}
                    >
                      <Trash2 size={16} aria-hidden="true" /> {t('common.remove')}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <div className="space-y-3 border-t border-line p-4">
        <div className="flex justify-between font-semibold">
          <span>{t('bag.total')}</span>
          <span>{formatPrice(bagTotal)}</span>
        </div>
        <Link
          to="/pass"
          onClick={closeBag}
          className="flex min-h-11 items-center justify-center rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700"
        >
          {t('bag.review')}
        </Link>
        <p className="text-xs text-ink-soft">{t('bag.sim')}</p>
      </div>
    </Dialog>
  )
}
