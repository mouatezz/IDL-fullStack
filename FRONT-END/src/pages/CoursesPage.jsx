import { useEffect, useMemo, useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import CourseList from '../components/CourseList'
import CourseForm from '../components/CourseForm'
import LoadingSpinner from '../components/LoadingSpinner'
import ConfirmDialog from '../components/ConfirmDialog'
import Toast from '../components/Toast'
import { GET_COURSES, GET_STUDENTS, CREATE_COURSE, UPDATE_COURSE, DELETE_COURSE } from '../services/graphql'

const ITEMS_PER_PAGE = 10

const CoursesPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [toast, setToast] = useState({ type: 'info', message: '' })
  const [confirmState, setConfirmState] = useState({ open: false, payload: null })
  const [currentPage, setCurrentPage] = useState(1)

  const { data: coursesData, loading: coursesLoading, refetch: refetchCourses } = useQuery(GET_COURSES)
  const { data: studentsData, loading: studentsLoading } = useQuery(GET_STUDENTS)
  const [createCourse] = useMutation(CREATE_COURSE, {
    refetchQueries: [{ query: GET_COURSES }],
  })
  const [updateCourse] = useMutation(UPDATE_COURSE, {
    refetchQueries: [{ query: GET_COURSES }],
  })
  const [deleteCourse] = useMutation(DELETE_COURSE, {
    refetchQueries: [{ query: GET_COURSES }],
  })

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  useEffect(() => {
    const handler = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') {
        event.preventDefault()
        setEditingCourse(null)
        setIsFormOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const courses = coursesData?.courses || []
  const students = studentsData?.students || []

  const filteredCourses = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return courses.filter((course) =>
      [course.name, course.instructor, course.category]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term)),
    )
  }, [courses, searchTerm])

  const sortedCourses = useMemo(() => {
    const sorted = [...filteredCourses]
    if (!sortConfig?.key) return sorted
    sorted.sort((a, b) => {
      const result = a[sortConfig.key].localeCompare(b[sortConfig.key])
      return sortConfig.direction === 'asc' ? result : -result
    })
    return sorted
  }, [filteredCourses, sortConfig])

  const totalPages = Math.max(1, Math.ceil(sortedCourses.length / ITEMS_PER_PAGE))
  const paginatedCourses = sortedCourses.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
      }
      return { key, direction: 'asc' }
    })
  }

  const handleSaveCourse = async (formData) => {
    try {
      if (editingCourse) {
        await updateCourse({
          variables: {
            id: editingCourse.id,
            input: {
              name: formData.name,
              instructor: formData.instructor,
              category: formData.category,
              schedule: formData.schedule,
            },
          },
        })
        setToast({ type: 'success', message: 'Course updated' })
      } else {
        await createCourse({
          variables: {
            input: {
              name: formData.name,
              instructor: formData.instructor,
              category: formData.category,
              schedule: formData.schedule,
            },
          },
        })
        setToast({ type: 'success', message: 'Course created' })
      }
    } catch (error) {
      console.error('Error saving course:', error)
      setToast({ type: 'error', message: error.message || 'Failed to save course' })
    } finally {
      setIsFormOpen(false)
      setEditingCourse(null)
    }
  }

  const handleDeleteRequest = (course) => setConfirmState({ open: true, payload: course })

  const handleDeleteCourse = async () => {
    const course = confirmState.payload
    setConfirmState({ open: false, payload: null })
    if (!course) return
    try {
      await deleteCourse({
        variables: { id: course.id },
      })
      setToast({ type: 'success', message: 'Course deleted' })
    } catch (error) {
      console.error('Error deleting course:', error)
      setToast({ type: 'error', message: error.message || 'Failed to delete course' })
    }
  }

  if (coursesLoading || studentsLoading) return <LoadingSpinner label="Loading courses..." />

  // Transform course for display
  const transformCourseForDisplay = (course) => ({
    id: course.id,
    name: course.name,
    instructor: course.instructor,
    category: course.category,
    schedule: course.schedule,
    students: course.studentCourses?.map((sc) => ({
      id: sc.student.id,
      first_name: sc.student.firstName,
      last_name: sc.student.lastName,
      email: sc.student.email,
      university: sc.student.university,
    })) || [],
  })

  return (
    <div className="space-y-6">
      <CourseList
        courses={paginatedCourses.map(transformCourseForDisplay)}
        searchTerm={searchTerm}
        onSearch={setSearchTerm}
        sortConfig={sortConfig}
        onSort={handleSort}
        onEdit={(course) => {
          setEditingCourse({
            id: course.id,
            name: course.name,
            instructor: course.instructor,
            category: course.category,
            schedule: course.schedule,
          })
          setIsFormOpen(true)
        }}
        onDelete={handleDeleteRequest}
        onCourseSelect={setSelectedCourse}
        selectedCourseId={selectedCourse?.id ?? null}
        onAdd={() => {
          setEditingCourse(null)
          setIsFormOpen(true)
        }}
        onExport={() => {
          const csv = [
            ['ID', 'Name', 'Instructor', 'Category', 'Schedule', 'Enrolled'].join(','),
            ...courses.map((c) =>
              [
                c.id,
                c.name,
                c.instructor,
                c.category || '',
                c.schedule || '',
                c.studentCourses?.length || 0,
              ].join(','),
            ),
          ].join('\n')
          const blob = new Blob([csv], { type: 'text/csv' })
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = 'courses.csv'
          a.click()
        }}
        onPrint={() => window.print()}
        pagination={{
          currentPage,
          totalPages,
          onPageChange: setCurrentPage,
        }}
      />

      {selectedCourse && (
        <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-card">
          <h3 className="text-xl font-semibold text-neutral-900">{selectedCourse.name} — enrolled students</h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {selectedCourse.studentCourses?.length ? (
              selectedCourse.studentCourses.map((sc) => (
                <article
                  key={sc.student.id}
                  className="rounded-2xl border border-neutral-100 p-4 text-sm text-neutral-600"
                >
                  <p className="text-sm font-semibold text-neutral-900">
                    {sc.student.firstName} {sc.student.lastName}
                  </p>
                  <p>{sc.student.email}</p>
                  <p className="text-xs text-neutral-400">{sc.student.university?.name ?? 'No university listed'}</p>
                </article>
              ))
            ) : (
              <p className="text-sm text-neutral-500">No students enrolled yet.</p>
            )}
          </div>
        </section>
      )}

      {isFormOpen && (
        <CourseForm
          key={editingCourse?.id ?? 'new'}
          open={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSaveCourse}
          initialValues={editingCourse}
        />
      )}
      <ConfirmDialog
        open={confirmState.open}
        message={`Delete course ${confirmState.payload?.name}?`}
        onCancel={() => setConfirmState({ open: false, payload: null })}
        onConfirm={handleDeleteCourse}
      />
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ ...toast, message: '' })} />
    </div>
  )
}

export default CoursesPage
