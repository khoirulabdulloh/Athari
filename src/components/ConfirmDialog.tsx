import { useState } from 'react'
import { useI18n } from '../i18n'
import Dialog from './Dialog'
import { TextField, btnDanger, btnOutline, btnPrimary } from './forms'

interface Props {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
  /** When set, the user must type this exact word before the confirm button works. */
  requireText?: string
  danger?: boolean
}

// Every destructive or status-changing action goes through this dialog.
export default function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose, requireText, danger = true }: Props) {
  const { t } = useI18n()
  const [typed, setTyped] = useState('')
  const blocked = requireText !== undefined && typed.trim() !== requireText
  return (
    <Dialog title={title} onClose={onClose}>
      <div className="space-y-4 p-5">
        <p className="text-sm">{message}</p>
        {requireText !== undefined && (
          <TextField id="confirm-text" label={t('confirm.typeToConfirm', { word: requireText })} value={typed} onChange={setTyped} dir="ltr" autoComplete="off" />
        )}
        <div className="flex gap-2">
          <button type="button" onClick={onClose} className={`${btnOutline} flex-1`}>{t('common.cancel')}</button>
          <button
            type="button"
            disabled={blocked}
            onClick={() => {
              onConfirm()
              onClose()
            }}
            className={`${danger ? btnDanger : btnPrimary} flex-1`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Dialog>
  )
}
