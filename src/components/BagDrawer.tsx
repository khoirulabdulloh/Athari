import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { useStore } from '../store'
import { getMaker } from '../data/makers'
import Dialog from './Dialog'
import QtyStepper from './QtyStepper'

export default function BagDrawer() {
  const { bagOpen, closeBag, bag, bagTotal, setQty, removeLine } = useStore()
  if (!bagOpen) return null

  return (
    <Dialog title="Order Bag" variant="drawer" onClose={closeBag}>
      <div className="flex-1 overflow-y-auto p-4">
        {bag.length === 0 ? (
          <div className="py-12 text-center text-ink-soft">
            <ShoppingBag className="mx-auto mb-3" size={36} aria-hidden="true" />
            <p className="font-semibold text-ink">Your bag is empty</p>
            <p className="text-sm">Open a maker and tap Re-Order / Request Batch.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {bag.map((line) => {
              const maker = getMaker(line.makerId)
              const product = maker?.products.find((p) => p.id === line.productId)
              if (!maker || !product) return null
              return (
                <li key={`${line.makerId}-${line.productId}`} className="rounded-xl border border-sand-200 bg-white p-3">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-xs text-ink-soft">
                        {product.unit} from {maker.name}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-semibold">AED {product.priceAed * line.qty}</p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <QtyStepper
                      label={`Quantity of ${product.name}`}
                      value={line.qty}
                      onChange={(q) => setQty(line.makerId, line.productId, q)}
                    />
                    <button
                      type="button"
                      onClick={() => removeLine(line.makerId, line.productId)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-medium text-terra-700 hover:bg-sand-100"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={16} aria-hidden="true" /> Remove
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <div className="space-y-3 border-t border-sand-200 p-4">
        <div className="flex justify-between font-semibold">
          <span>Estimated total</span>
          <span>AED {bagTotal}</span>
        </div>
        <Link
          to="/pass"
          onClick={closeBag}
          className="flex min-h-11 items-center justify-center rounded-xl bg-terra-600 px-4 text-sm font-semibold text-white hover:bg-terra-700"
        >
          Review and request order
        </Link>
        <p className="text-xs text-ink-soft">Payment is simulated in this demo. No money is charged.</p>
      </div>
    </Dialog>
  )
}
