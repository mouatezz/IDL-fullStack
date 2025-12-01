import { useState } from 'react'
import PropTypes from 'prop-types'
import { X } from 'lucide-react'

const emptyForm = {
  name: '',
  instructor: '',
  category: '',
  schedule: '',
}

const CourseForm = ({ open, onClose, onSubmit, initialValues }) => {
  const [form, setForm] = useState(
    initialValues
      ? {
          name: initialValues.name ?? '',
          instructor: initialValues.instructor ?? '',
          category: initialValues.category ?? '',
          schedule: initialValues.schedule ?? '',
        }
      : emptyForm,
  )
  const [errors, setErrors] = useState({})

  if (!open) return null

  const handleInput = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!form.instructor.trim()) nextErrors.instructor = 'Instructor is required'
    if (!form.category.trim()) nextErrors.category = 'Category is required'
    if (!form.schedule.trim()) nextErrors.schedule = 'Schedule is required'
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
          <h3 className="text-xl font-semibold text-neutral-900">{initialValues ? 'Edit Course' : 'Add Course'}</h3>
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
            Course Name
            <input
              name="name"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.name}
              onChange={handleInput}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600">
            Instructor
            <input
              name="instructor"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.instructor}
              onChange={handleInput}
            />
            {errors.instructor && <p className="mt-1 text-xs text-red-500">{errors.instructor}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600">
            Category
            <input
              name="category"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.category}
              onChange={handleInput}
            />
            {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category}</p>}
          </label>
          <label className="text-sm font-medium text-neutral-600">
            Schedule
            <input
              name="schedule"
              placeholder="Mon/Wed 10:00 - 11:30"
              className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              value={form.schedule}
              onChange={handleInput}
            />
            {errors.schedule && <p className="mt-1 text-xs text-red-500">{errors.schedule}</p>}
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
              {initialValues ? 'Save changes' : 'Create course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

CourseForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.shape({
    name: PropTypes.string,
    instructor: PropTypes.string,
    category: PropTypes.string,
    schedule: PropTypes.string,
    }),
}

CourseForm.defaultProps = {
  initialValues: null,
}

export default CourseForm

