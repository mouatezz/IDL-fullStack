import PropTypes from 'prop-types'
import { AlertTriangle } from 'lucide-react'
import clsx from 'classnames'

const ConfirmDialog = ({
  open,
  title = 'Confirm action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  confirmTone = 'danger',
  loading = false,
}) => {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-neutral-900/50 px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-card">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-red-50 p-2">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden />
          </span>
          <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        </div>
        <p className="mt-4 text-sm text-neutral-600">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={clsx(
              'rounded-lg px-4 py-2 text-sm font-semibold text-white transition',
              {
                'bg-red-600 hover:bg-red-700': confirmTone === 'danger',
                'bg-primary-600 hover:bg-primary-700': confirmTone === 'primary',
                'opacity-70': loading,
              },
            )}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

ConfirmDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  title: PropTypes.string,
  message: PropTypes.string.isRequired,
  confirmLabel: PropTypes.string,
  cancelLabel: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  confirmTone: PropTypes.oneOf(['danger', 'primary']),
  loading: PropTypes.bool,
}

export default ConfirmDialog

