import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import { Search, X, BookOpen } from 'lucide-react'

const EnrollmentModal = ({ open, onClose, student, courses, loading, onEnroll }) => {
  const [search, setSearch] = useState('')

  const filteredCourses = useMemo(() => {
    if (!open || !student) return []
    const term = search.toLowerCase()
    return courses.filter(
      (course) =>
        course.name.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term) ||
        (course.category ?? '').toLowerCase().includes(term),
    )
  }, [courses, search, open, student])

  if (!open || !student) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/40 px-4">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-neutral-900">
              Enroll {student.firstName} {student.lastName} in a Course
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              Choose from the list of courses they&apos;re not yet enrolled in.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-neutral-200 p-2 text-neutral-500 transition hover:text-neutral-800"
            aria-label="Close enrollment dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-neutral-400" />
            <input
              type="search"
              placeholder="Search by course or instructor"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-11 py-3 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>
          <p className="text-xs text-neutral-400">
            {courses.length} available course{courses.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
          {loading && (
            <p className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm text-neutral-500">
              Loading available courses...
            </p>
          )}

          {!loading && !courses.length && (
            <p className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm text-neutral-500">
              This student is already enrolled in all available courses.
            </p>
          )}

          {!loading && courses.length > 0 && filteredCourses.length === 0 && (
            <p className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm text-neutral-500">
              No courses match your search. Try a different name or instructor.
            </p>
          )}

          {!loading &&
            filteredCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-100 bg-neutral-50 px-4 py-3 text-sm"
              >
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{course.name}</p>
                  <p className="text-xs text-neutral-500">
                    Instructor: {course.instructor} • Schedule: {course.schedule}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                    <BookOpen className="h-3 w-3" />
                    {course.category}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => onEnroll(course)}
                  className="rounded-2xl bg-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Enroll
                </button>
              </article>
            ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

EnrollmentModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  student: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
  }),
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      instructor: PropTypes.string.isRequired,
      category: PropTypes.string,
      schedule: PropTypes.string,
    }),
  ).isRequired,
  loading: PropTypes.bool,
  onEnroll: PropTypes.func.isRequired,
}

EnrollmentModal.defaultProps = {
  student: null,
  loading: false,
}

export default EnrollmentModal


