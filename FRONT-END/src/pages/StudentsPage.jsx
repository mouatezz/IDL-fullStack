import { useEffect, useMemo, useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import StudentList from '../components/StudentList'
import StudentForm from '../components/StudentForm'
import LoadingSpinner from '../components/LoadingSpinner'
import ConfirmDialog from '../components/ConfirmDialog'
import Toast from '../components/Toast'
import {
  GET_STUDENTS,
  GET_UNIVERSITIES,
  CREATE_STUDENT,
  UPDATE_STUDENT,
  DELETE_STUDENT,
} from '../services/graphql'

const ITEMS_PER_PAGE = 10

const StudentsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'firstName', direction: 'asc' })
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [toast, setToast] = useState({ type: 'info', message: '' })
  const [confirmState, setConfirmState] = useState({ open: false, payload: null })
  const [currentPage, setCurrentPage] = useState(1)

  const { data: studentsData, loading: studentsLoading, refetch: refetchStudents } = useQuery(GET_STUDENTS)
  const { data: universitiesData, loading: universitiesLoading } = useQuery(GET_UNIVERSITIES)
  const [createStudent] = useMutation(CREATE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
  })
  const [updateStudent] = useMutation(UPDATE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
  })
  const [deleteStudent] = useMutation(DELETE_STUDENT, {
    refetchQueries: [{ query: GET_STUDENTS }],
  })

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') {
        event.preventDefault()
        setIsFormOpen(true)
        setEditingStudent(null)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const students = studentsData?.students || []
  const universities = universitiesData?.universities || []

  const filteredStudents = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return students.filter((student) =>
      [
        student.firstName,
        student.lastName,
        student.email,
        student.university?.name,
      ]
        .filter(Boolean)
        .some((value) => value.toString().toLowerCase().includes(term)),
    )
  }, [searchTerm, students])

  const sortedStudents = useMemo(() => {
    const sorted = [...filteredStudents]
    if (!sortConfig?.key) return sorted
    sorted.sort((a, b) => {
      let aValue = a[sortConfig.key] || ''
      let bValue = b[sortConfig.key] || ''
      if (sortConfig.key === 'university') {
        aValue = a.university?.name || ''
        bValue = b.university?.name || ''
      }
      const result = aValue.toString().localeCompare(bValue.toString(), undefined, { numeric: true })
      return sortConfig.direction === 'asc' ? result : -result
    })
    return sorted
  }, [filteredStudents, sortConfig])

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / ITEMS_PER_PAGE))
  const paginatedStudents = sortedStudents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
      }
      return { key, direction: 'asc' }
    })
  }

  const handleSaveStudent = async (formData) => {
    try {
      if (editingStudent) {
        await updateStudent({
          variables: {
            id: editingStudent.id,
            input: {
              firstName: formData.first_name,
              lastName: formData.last_name,
              email: formData.email,
              universityId: formData.university_id,
            },
          },
        })
        setToast({ type: 'success', message: 'Student updated' })
      } else {
        await createStudent({
          variables: {
            input: {
              firstName: formData.first_name,
              lastName: formData.last_name,
              email: formData.email,
              universityId: formData.university_id,
            },
          },
        })
        setToast({ type: 'success', message: 'Student created' })
      }
    } catch (error) {
      console.error('Error saving student:', error)
      setToast({ type: 'error', message: error.message || 'Failed to save student' })
    } finally {
      setIsFormOpen(false)
      setEditingStudent(null)
    }
  }

  const handleDeleteRequest = (student) => setConfirmState({ open: true, payload: student })

  const handleDeleteStudent = async () => {
    const student = confirmState.payload
    setConfirmState({ open: false, payload: null })
    if (!student) return
    try {
      await deleteStudent({
        variables: { id: student.id },
      })
      setToast({ type: 'success', message: 'Student deleted' })
    } catch (error) {
      console.error('Error deleting student:', error)
      setToast({ type: 'error', message: error.message || 'Failed to delete student' })
    }
  }

  const handleSelectStudent = (student) => {
    setSelectedStudent(student)
  }

  if (studentsLoading || universitiesLoading) return <LoadingSpinner label="Loading students..." />

  // Transform student for display
  const transformStudentForDisplay = (student) => ({
    id: student.id,
    first_name: student.firstName,
    last_name: student.lastName,
    email: student.email,
    university_id: student.university?.id,
    university: student.university,
    courses: student.studentCourses?.map((sc) => sc.course) || [],
  })

  return (
    <div className="space-y-6">
      <StudentList
        students={paginatedStudents.map(transformStudentForDisplay)}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
        sortConfig={sortConfig}
        onSort={handleSort}
        onEdit={(student) => {
          setEditingStudent({
            id: student.id,
            first_name: student.first_name,
            last_name: student.last_name,
            email: student.email,
            university_id: student.university_id,
          })
          setIsFormOpen(true)
        }}
        onDelete={handleDeleteRequest}
        onSelect={handleSelectStudent}
        selectedStudentId={selectedStudent?.id ?? null}
        onAdd={() => {
          setEditingStudent(null)
          setIsFormOpen(true)
        }}
        onExport={() => {
          const csv = [
            ['ID', 'FirstName', 'LastName', 'Email', 'University'].join(','),
            ...students.map((s) =>
              [s.id, s.firstName, s.lastName, s.email, s.university?.name || ''].join(','),
            ),
          ].join('\n')
          const blob = new Blob([csv], { type: 'text/csv' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'students.csv'
          a.click()
        }}
        onPrint={() => window.print()}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
        }}
      />

      {selectedStudent && (
        <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-card">
          <h3 className="text-xl font-semibold text-neutral-900">
            Courses for {selectedStudent.firstName} {selectedStudent.lastName}
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {selectedStudent.studentCourses?.length ? (
              selectedStudent.studentCourses.map((sc) => (
                <article
                  key={sc.course.id}
                  className="rounded-2xl border border-neutral-100 p-4 text-sm text-neutral-600"
                >
                  <p className="text-sm font-semibold text-neutral-900">{sc.course.name}</p>
                  <p>Instructor: {sc.course.instructor}</p>
                  <p>Schedule: {sc.course.schedule}</p>
                </article>
              ))
            ) : (
              <p className="text-sm text-neutral-500">No enrollments recorded.</p>
            )}
          </div>
        </section>
      )}

      {isFormOpen && (
        <StudentForm
          key={editingStudent?.id ?? 'new'}
          open={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSaveStudent}
          initialValues={editingStudent}
          universities={universities.map((u) => ({ id: u.id, name: u.name, location: u.location }))}
        />
      )}
      <ConfirmDialog
        open={confirmState.open}
        message={`Delete ${confirmState.payload?.firstName} ${confirmState.payload?.lastName}?`}
        onCancel={() => setConfirmState({ open: false, payload: null })}
        onConfirm={handleDeleteStudent}
      />
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ ...toast, message: '' })} />
    </div>
  )
}

export default StudentsPage
