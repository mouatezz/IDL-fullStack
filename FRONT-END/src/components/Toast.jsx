import PropTypes from 'prop-types'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'
import clsx from 'classnames'
import { useEffect } from 'react'

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
}

const Toast = ({ type = 'info', message, onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => onClose?.(), duration)
    return () => clearTimeout(timer)
  }, [duration, message, onClose])

  if (!message) return null

  const Icon = icons[type] ?? Info

  return (
    <div className="fixed right-4 top-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-neutral-200 bg-white p-4 shadow-card transition">
      <span
        className={clsx('rounded-full p-2', {
          'bg-emerald-50 text-emerald-600': type === 'success',
          'bg-red-50 text-red-600': type === 'error',
          'bg-blue-50 text-primary-600': type === 'info',
        })}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <p className="flex-1 text-sm font-medium text-neutral-800">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="text-neutral-400 transition hover:text-neutral-600"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

Toast.propTypes = {
  type: PropTypes.oneOf(['success', 'error', 'info']),
  message: PropTypes.string,
  onClose: PropTypes.func,
  duration: PropTypes.number,
}

export default Toast

