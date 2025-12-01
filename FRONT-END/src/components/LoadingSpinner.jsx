import PropTypes from 'prop-types'
import { Loader2 } from 'lucide-react'

const LoadingSpinner = ({ label = 'Loading data...' }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-primary-600">
    <Loader2 className="h-10 w-10 animate-spin" aria-hidden />
    <p className="text-sm font-medium text-neutral-600">{label}</p>
  </div>
)

LoadingSpinner.propTypes = {
  label: PropTypes.string,
}

export default LoadingSpinner

