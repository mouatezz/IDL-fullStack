import PropTypes from 'prop-types'
import clsx from 'classnames'
import { useMemo } from 'react'
import { Search, Users, Edit3, Trash2, Download, Printer, Plus, ListFilter } from 'lucide-react'

const CourseList = ({
  courses,
  searchTerm,
  onSearch,
  sortConfig,
  onSort,
  onEdit,
  onDelete,
  onCourseSelect,
  selectedCourseId,
  onAdd,
  onExport,
  onPrint,
  pagination,
}) => {
  const sortLabel = useMemo(() => {
    if (!sortConfig?.key) return 'Sort'
    const readable = sortConfig.key === 'name' ? 'Name' : sortConfig.key === 'instructor' ? 'Instructor' : 'Category'
    return `${readable} (${sortConfig.direction === 'asc' ? '↑' : '↓'})`
  }, [sortConfig])

  return (
    <section className="rounded-3xl bg-white p-6 shadow-card">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900">Courses</h2>
          <p className="text-sm text-neutral-500">Organize catalog, instructors, and rosters</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
          >
            <Printer className="h-4 w-4" />
            Print
          </button>
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-card shadow-primary-600/20 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4" />
            Add Course
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Search by name, instructor, or category"
            value={searchTerm}
            onChange={(event) => onSearch(event.target.value)}
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-11 py-3 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-neutral-500">Sort by</label>
          <button
            type="button"
            onClick={() => onSort(sortConfig?.key ?? 'name')}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
          >
            <ListFilter className="h-4 w-4" />
            {sortLabel}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {courses.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-200 p-6 text-center text-sm text-neutral-500">
            No courses match the current filters.
          </p>
        ) : (
          courses.map((course) => (
            <article
              key={course.id}
              className={clsx(
                'rounded-3xl border border-neutral-100 p-5 transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card',
                selectedCourseId === course.id && 'border-primary-300 shadow-card',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary-500">
                    #{course.id} • {course.category}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-neutral-900">{course.name}</h3>
                  <p className="text-sm text-neutral-500">Instructor: {course.instructor}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onCourseSelect(course)}
                  className="rounded-full border border-neutral-200 p-2 text-neutral-400 hover:text-primary-600"
                  aria-label="View enrolled students"
                >
                  <Users className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-neutral-600">
                Schedule: <span className="font-medium text-neutral-800">{course.schedule}</span>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                {(course.students ?? []).slice(0, 3).map((student) => (
                  <span
                    key={student.id}
                    className="rounded-full bg-primary-50 px-3 py-1 font-semibold text-primary-700"
                  >
                    {student.first_name} {student.last_name}
                  </span>
                ))}
                {course.students?.length > 3 && (
                  <span className="rounded-full bg-neutral-100 px-3 py-1 font-semibold text-neutral-500">
                    +{course.students.length - 3} more
                  </span>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:text-primary-600"
                  onClick={() => onEdit(course)}
                  aria-label="Edit course"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="rounded-full border border-neutral-200 p-2 text-red-500 hover:text-red-600"
                  onClick={() => onDelete(course)}
                  aria-label="Delete course"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {pagination?.totalPages > 1 && (
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-neutral-500 md:flex-row">
          <p>
            Page {pagination.currentPage} of {pagination.totalPages}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-2xl border border-neutral-200 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
              disabled={pagination.currentPage === 1}
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-2xl border border-neutral-200 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() =>
                pagination.onPageChange(Math.min(pagination.totalPages, pagination.currentPage + 1))
              }
              disabled={pagination.currentPage === pagination.totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

CourseList.propTypes = {
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      instructor: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      schedule: PropTypes.string.isRequired,
      students: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
          first_name: PropTypes.string,
          last_name: PropTypes.string,
        }),
      ),
    }),
  ).isRequired,
  searchTerm: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
  sortConfig: PropTypes.shape({
    key: PropTypes.string,
    direction: PropTypes.oneOf(['asc', 'desc']),
  }),
  onSort: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onCourseSelect: PropTypes.func.isRequired,
  selectedCourseId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onAdd: PropTypes.func.isRequired,
  onExport: PropTypes.func.isRequired,
  onPrint: PropTypes.func.isRequired,
  pagination: PropTypes.shape({
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
  }),
}

CourseList.defaultProps = {
  sortConfig: null,
  selectedCourseId: null,
  pagination: null,
}

export default CourseList

