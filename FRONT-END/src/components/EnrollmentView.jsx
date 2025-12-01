import PropTypes from 'prop-types'
import { Search, ChevronDown, CheckCircle2, Plus } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'

const EnrollmentView = ({
  loading,
  error,
  students,
  filter,
  onFilterChange,
  onToggleEnrollment,
  onEnrollRequest,
}) => {
  if (loading) return <LoadingSpinner label="Loading enrollments..." />
  if (error)
    return (
      <div className="rounded-3xl bg-red-50 p-6 text-sm text-red-600">
        Unable to load enrollments. Please verify the GraphQL endpoint.
      </div>
    )

  return (
    <section className="rounded-3xl bg-white p-6 shadow-card">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900">Student Enrollments</h2>
          <p className="text-sm text-neutral-500">Combined view powered by GraphQL</p>
        </div>
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Filter by student or course name"
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-11 py-3 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {students.map((student) => (
          <details
            key={student.id}
            className="group rounded-3xl border border-neutral-100 p-5 transition hover:border-primary-200"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary-500">
                  #{student.id} • {student.university?.name ?? 'Unknown University'}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-neutral-900">
                  {student.firstName} {student.lastName}
                </h3>
                <p className="text-sm text-neutral-500">{student.email}</p>
              </div>
              <ChevronDown className="h-5 w-5 text-neutral-400 transition group-open:rotate-180" />
            </summary>
            <div className="mt-4 space-y-3">
              {(student.courses ?? []).map((course) => (
                <div
                  key={course.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-neutral-50 px-4 py-3 text-sm text-neutral-600"
                >
                  <div>
                    <p className="font-semibold text-neutral-800">
                      {course.name}{' '}
                      <span className="text-xs uppercase tracking-widest text-primary-500">{course.category}</span>
                    </p>
                    <p className="text-xs text-neutral-500">
                      Instructor: {course.instructor} • Schedule: {course.schedule}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" />
                      Enrolled
                    </span>
                    <button
                      type="button"
                      className="rounded-2xl border border-neutral-200 px-3 py-1.5 text-xs font-semibold text-red-500 hover:text-red-600"
                      onClick={() => onToggleEnrollment(student, course)}
                    >
                      Unenroll
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => onEnrollRequest(student)}
                className="inline-flex items-center gap-2 rounded-2xl border border-dashed border-primary-200 px-4 py-2 text-sm font-semibold text-primary-600 hover:border-primary-400 hover:text-primary-700"
              >
                <Plus className="h-4 w-4" />
                Enroll in new course
              </button>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

EnrollmentView.propTypes = {
  loading: PropTypes.bool,
  error: PropTypes.bool,
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      firstName: PropTypes.string.isRequired,
      lastName: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      university: PropTypes.shape({
        name: PropTypes.string,
      }),
      courses: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
          name: PropTypes.string,
          instructor: PropTypes.string,
          schedule: PropTypes.string,
          category: PropTypes.string,
        }),
      ),
    }),
  ).isRequired,
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onToggleEnrollment: PropTypes.func.isRequired,
  onEnrollRequest: PropTypes.func.isRequired,
}

EnrollmentView.defaultProps = {
  loading: false,
  error: false,
}

export default EnrollmentView

