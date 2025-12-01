import PropTypes from 'prop-types'
import { useMemo } from 'react'
import { Search, Edit3, Trash2, BookOpen, ArrowDownAZ, Download, Printer, Plus } from 'lucide-react'
import clsx from 'classnames'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'university', label: 'University' },
]

const StudentList = ({
  students,
  searchTerm,
  onSearch,
  sortConfig,
  onSort,
  onEdit,
  onDelete,
  onSelect,
  selectedStudentId,
  onAdd,
  onExport,
  onPrint,
  pagination,
}) => {
  const sortLabel = useMemo(() => {
    if (!sortConfig?.key) return 'Sort'
    const column = columns.find((col) => col.key === sortConfig.key)
    return `${column?.label ?? ''} (${sortConfig.direction === 'asc' ? '↑' : '↓'})`
  }, [sortConfig])

  return (
    <section className="rounded-3xl bg-white p-6 shadow-card">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-neutral-900">Students</h2>
          <p className="text-sm text-neutral-500">Manage roster, universities, and course access</p>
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
            Add Student
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            placeholder="Search by name, ID, or university"
            value={searchTerm}
            onChange={(event) => onSearch(event.target.value)}
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-11 py-3 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-neutral-500">Sort by</label>
          <button
            type="button"
            onClick={() => onSort(sortConfig?.key ?? 'first_name')}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
          >
            <ArrowDownAZ className="h-4 w-4" />
            {sortLabel}
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-neutral-400">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="cursor-pointer px-4 py-3 font-semibold"
                  onClick={() => onSort(column.key)}
                >
                  {column.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-sm text-neutral-500">
                  No students match the current filters.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr
                  key={student.id}
                  className={clsx(
                    'border-t border-neutral-100 transition hover:bg-primary-50/40',
                    selectedStudentId === student.id && 'bg-primary-50/80',
                  )}
                >
                  <td className="px-4 py-3 font-semibold text-neutral-700">{student.id}</td>
                  <td className="px-4 py-3 text-neutral-800">{student.first_name}</td>
                  <td className="px-4 py-3 text-neutral-800">{student.last_name}</td>
                  <td className="px-4 py-3 text-neutral-600">{student.email}</td>
                  <td className="px-4 py-3 text-neutral-600">{student.university?.name ?? '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:text-primary-600"
                        onClick={() => onSelect(student)}
                        aria-label="View enrollments"
                      >
                        <BookOpen className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-neutral-200 p-2 text-neutral-500 hover:text-primary-600"
                        onClick={() => onEdit(student)}
                        aria-label="Edit student"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="rounded-full border border-neutral-200 p-2 text-red-500 hover:text-red-600"
                        onClick={() => onDelete(student)}
                        aria-label="Delete student"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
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

StudentList.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      first_name: PropTypes.string.isRequired,
      last_name: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      university: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        name: PropTypes.string,
      }),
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
  onSelect: PropTypes.func.isRequired,
  selectedStudentId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onAdd: PropTypes.func.isRequired,
  onExport: PropTypes.func.isRequired,
  onPrint: PropTypes.func.isRequired,
  pagination: PropTypes.shape({
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
  }),
}

StudentList.defaultProps = {
  sortConfig: null,
  selectedStudentId: null,
  pagination: null,
}

export default StudentList

