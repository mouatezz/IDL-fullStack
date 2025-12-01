import { useEffect, useMemo, useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import LoadingSpinner from '../components/LoadingSpinner'
import ConfirmDialog from '../components/ConfirmDialog'
import Toast from '../components/Toast'
import {
  GET_UNIVERSITIES,
  CREATE_UNIVERSITY,
  UPDATE_UNIVERSITY,
  DELETE_UNIVERSITY,
} from '../services/graphql'
import { X } from 'lucide-react'

const ITEMS_PER_PAGE = 10

const UniversitiesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingUniversity, setEditingUniversity] = useState(null)
  const [toast, setToast] = useState({ type: 'info', message: '' })
  const [confirmState, setConfirmState] = useState({ open: false, payload: null })
  const [currentPage, setCurrentPage] = useState(1)
  const [formData, setFormData] = useState({ name: '', location: '' })

  const { data, loading, refetch } = useQuery(GET_UNIVERSITIES)
  const [createUniversity] = useMutation(CREATE_UNIVERSITY, {
    refetchQueries: [{ query: GET_UNIVERSITIES }],
  })
  const [updateUniversity] = useMutation(UPDATE_UNIVERSITY, {
    refetchQueries: [{ query: GET_UNIVERSITIES }],
  })
  const [deleteUniversity] = useMutation(DELETE_UNIVERSITY, {
    refetchQueries: [{ query: GET_UNIVERSITIES }],
  })

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  useEffect(() => {
    if (editingUniversity) {
      setFormData({
        name: editingUniversity.name || '',
        location: editingUniversity.location || '',
      })
    } else {
      setFormData({ name: '', location: '' })
    }
  }, [editingUniversity, isFormOpen])

  const universities = data?.universities || []

  const filteredUniversities = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return universities.filter((uni) =>
      [uni.name, uni.location]
        .filter(Boolean)
        .some((value) => value.toString().toLowerCase().includes(term)),
    )
  }, [searchTerm, universities])

  const sortedUniversities = useMemo(() => {
    const sorted = [...filteredUniversities]
    if (!sortConfig?.key) return sorted
    sorted.sort((a, b) => {
      const result = a[sortConfig.key].localeCompare(b[sortConfig.key])
      return sortConfig.direction === 'asc' ? result : -result
    })
    return sorted
  }, [filteredUniversities, sortConfig])

  const totalPages = Math.max(1, Math.ceil(sortedUniversities.length / ITEMS_PER_PAGE))
  const paginatedUniversities = sortedUniversities.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
      }
      return { key, direction: 'asc' }
    })
  }

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setToast({ type: 'error', message: 'University name is required' })
      return
    }

    try {
      if (editingUniversity) {
        await updateUniversity({
          variables: {
            id: editingUniversity.id,
            input: {
              name: formData.name,
              location: formData.location || null,
            },
          },
        })
        setToast({ type: 'success', message: 'University updated' })
      } else {
        await createUniversity({
          variables: {
            input: {
              name: formData.name,
              location: formData.location || null,
            },
          },
        })
        setToast({ type: 'success', message: 'University created' })
      }
      setIsFormOpen(false)
      setEditingUniversity(null)
    } catch (error) {
      console.error('Error saving university:', error)
      setToast({ type: 'error', message: error.message || 'Failed to save university' })
    }
  }

  const handleDeleteRequest = (university) => setConfirmState({ open: true, payload: university })

  const handleDelete = async () => {
    const university = confirmState.payload
    setConfirmState({ open: false, payload: null })
    if (!university) return
    try {
      await deleteUniversity({
        variables: { id: university.id },
      })
      setToast({ type: 'success', message: 'University deleted' })
    } catch (error) {
      console.error('Error deleting university:', error)
      setToast({ type: 'error', message: error.message || 'Failed to delete university' })
    }
  }

  if (loading) return <LoadingSpinner label="Loading universities..." />

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-card">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900">Universities</h2>
            <p className="text-sm text-neutral-500">Manage university records</p>
          </div>
          <div className="flex gap-3">
            <input
              type="search"
              placeholder="Search universities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
            <button
              onClick={() => {
                setEditingUniversity(null)
                setIsFormOpen(true)
              }}
              className="rounded-2xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Add University
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-neutral-100 bg-white shadow-card overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50">
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-700 cursor-pointer"
                onClick={() => handleSort('name')}
              >
                Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-700 cursor-pointer"
                onClick={() => handleSort('location')}
              >
                Location {sortConfig.key === 'location' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Students
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {paginatedUniversities.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-neutral-500">
                  No universities found
                </td>
              </tr>
            ) : (
              paginatedUniversities.map((university) => (
                <tr key={university.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900">
                    {university.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">
                    {university.location || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">
                    {university.students?.length || 0} students
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => {
                        setEditingUniversity(university)
                        setIsFormOpen(true)
                      }}
                      className="text-primary-600 hover:text-primary-900 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteRequest(university)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-neutral-200 flex justify-between items-center">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-2xl border border-neutral-200 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm text-neutral-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-2xl border border-neutral-200 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-neutral-900/40 px-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-neutral-900">
                {editingUniversity ? 'Edit University' : 'Add University'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false)
                  setEditingUniversity(null)
                }}
                className="rounded-full border border-neutral-200 p-2 text-neutral-500 transition hover:text-neutral-800"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 grid gap-4">
              <label className="text-sm font-medium text-neutral-600">
                University Name *
                <input
                  className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </label>
              <label className="text-sm font-medium text-neutral-600">
                Location
                <input
                  className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-2.5 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsFormOpen(false)
                    setEditingUniversity(null)
                  }}
                  className="rounded-2xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-2xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
                >
                  {editingUniversity ? 'Save changes' : 'Create university'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmState.open}
        message={`Delete ${confirmState.payload?.name}?`}
        onCancel={() => setConfirmState({ open: false, payload: null })}
        onConfirm={handleDelete}
      />
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ ...toast, message: '' })} />
    </div>
  )
}

export default UniversitiesPage

