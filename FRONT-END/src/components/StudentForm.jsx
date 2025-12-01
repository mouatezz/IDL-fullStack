import { useState } from 'react'
import PropTypes from 'prop-types'
import { X } from 'lucide-react'

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  university_id: '',
}

const StudentForm = ({ open, onClose, onSubmit, initialValues, universities }) => {
  const [form, setForm] = useState(
    initialValues
      ? {
          first_name: initialValues.first_name ?? '',
          last_name: initialValues.last_name ?? '',
          email: initialValues.email ?? '',
          university_id: initialValues.university_id ?? '',
        }
      : emptyForm,
  )
  const [errors, setErrors] = useState({})

  if (!open) return null

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.first_name.trim()) nextErrors.first_name = 'First name is required'
    if (!form.last_name.trim()) nextErrors.last_name = 'Last name is required'
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email'
    }
    if (!form.university_id) nextErrors.university_id = 'Select a university'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-neutral-900/40 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-card">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-neutral-900">
            {initialValues ? 'Edit Student' : 'Add Student'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-neutral-200 p-2 text-neutral-500 transition hover:text-neutral-800"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className="text-sm font-medium text-neutral-600">
            First Name
            <input
              name="first_name"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.first_name}
              onChange={handleChange}
            />
            {errors.first_name && <p className="mt-1 text-xs text-red-500">{errors.first_name}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600">
            Last Name
            <input
              name="last_name"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.last_name}
              onChange={handleChange}
            />
            {errors.last_name && <p className="mt-1 text-xs text-red-500">{errors.last_name}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600 md:col-span-2">
            Email
            <input
              name="email"
              type="email"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600 md:col-span-2">
            University
            <select
              name="university_id"
              value={form.university_id}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
            >
              <option value="">Select university</option>
              {universities.map((uni) => (
                <option key={uni.id} value={uni.id}>
                  {uni.name} — {uni.location}
                </option>
              ))}
            </select>
            {errors.university_id && <p className="mt-1 text-xs text-red-500">{errors.university_id}</p>}
          </label>
          <div className="md:col-span-2 flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-2xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              {initialValues ? 'Save changes' : 'Create student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

StudentForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({
    first_name: PropTypes.string,
    last_name: PropTypes.string,
    email: PropTypes.string,
    university_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
  universities: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
    }),
  ),
}

StudentForm.defaultProps = {
  initialValues: null,
  universities: [],
}

export default StudentForm

