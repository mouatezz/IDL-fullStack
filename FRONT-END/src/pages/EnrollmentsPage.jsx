import { useEffect, useMemo, useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react'
import LoadingSpinner from '../components/LoadingSpinner'
import Toast from '../components/Toast'
import ConfirmDialog from '../components/ConfirmDialog'
import {
  GET_COURSES,
  GET_STUDENTS,
  GET_STUDENT_COURSES,
  ENROLL_STUDENT,
  UNENROLL_STUDENT,
} from '../services/graphql'

const EnrollmentsPage = () => {
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [selectedCourseId, setSelectedCourseId] = useState(null)
  const [toast, setToast] = useState({ type: 'info', message: '' })
  const [confirmState, setConfirmState] = useState({ open: false, payload: null })

  const { data: coursesData, loading: coursesLoading, refetch: refetchCourses } = useQuery(GET_COURSES)
  const { data: studentsData, loading: studentsLoading, refetch: refetchStudents } = useQuery(GET_STUDENTS)
  const { data: enrollmentsData, loading: enrollmentsLoading, refetch: refetchEnrollments } =
    useQuery(GET_STUDENT_COURSES)

  const [enrollStudent] = useMutation(ENROLL_STUDENT, {
    refetchQueries: [{ query: GET_STUDENT_COURSES }, { query: GET_STUDENTS }],
  })
  const [unenrollStudent] = useMutation(UNENROLL_STUDENT, {
    refetchQueries: [{ query: GET_STUDENT_COURSES }, { query: GET_STUDENTS }],
  })

  const courses = coursesData?.courses || []
  const students = studentsData?.students || []
  const enrollments = enrollmentsData?.studentCourses || []

  // Create a map of student ID to their enrolled courses
  const studentEnrollmentsMap = useMemo(() => {
    const map = new Map()
    students.forEach((student) => {
      const studentEnrollments = enrollments.filter((e) => e.studentId === student.id)
      map.set(student.id, {
        student,
        courses: studentEnrollments.map((e) => e.course),
      })
    })
    return map
  }, [students, enrollments])

  const handleEnroll = async () => {
    if (!selectedStudentId || !selectedCourseId) {
      setToast({ type: 'error', message: 'Please select both a student and a course' })
      return
    }

    // Check if already enrolled
    const existing = enrollments.find(
      (e) => e.studentId === selectedStudentId && e.course.id === selectedCourseId,
    )
    if (existing) {
      setToast({ type: 'error', message: 'Student is already enrolled in this course' })
      return
    }

    try {
      await enrollStudent({
        variables: {
          input: {
            studentId: selectedStudentId,
            courseId: selectedCourseId,
          },
        },
      })
      setToast({ type: 'success', message: 'Student enrolled successfully' })
      setSelectedStudentId(null)
      setSelectedCourseId(null)
    } catch (error) {
      console.error('Error enrolling student:', error)
      setToast({ type: 'error', message: error.message || 'Failed to enroll student' })
    }
  }

  const handleUnenrollRequest = (studentId, courseId) => {
    setConfirmState({ open: true, payload: { studentId, courseId } })
  }

  const handleUnenroll = async () => {
    const { studentId, courseId } = confirmState.payload
    setConfirmState({ open: false, payload: null })
    if (!studentId || !courseId) return

    try {
      await unenrollStudent({
        variables: {
          studentId,
          courseId,
        },
      })
      setToast({ type: 'success', message: 'Student unenrolled successfully' })
    } catch (error) {
      console.error('Error unenrolling student:', error)
      setToast({ type: 'error', message: error.message || 'Failed to unenroll student' })
    }
  }

  if (coursesLoading || studentsLoading || enrollmentsLoading) {
    return <LoadingSpinner label="Loading enrollments..." />
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-card">
        <h2 className="text-2xl font-semibold text-neutral-900">Student Enrollment Management</h2>
        <p className="mt-2 text-sm text-neutral-500">Select a student and course, then click Enroll</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Section: Courses */}
        <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-card">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Available Courses</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {courses.length === 0 ? (
              <p className="text-sm text-neutral-500">No courses available. Create courses first.</p>
            ) : (
              courses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourseId(course.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition ${
                    selectedCourseId === course.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-neutral-200 hover:border-primary-200'
                  }`}
                >
                  <p className="font-semibold text-neutral-900">{course.name}</p>
                  <p className="text-xs text-neutral-500">Instructor: {course.instructor}</p>
                  <p className="text-xs text-neutral-500">Category: {course.category || 'N/A'}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Middle Section: Students */}
        <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-card">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Available Students</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {students.length === 0 ? (
              <p className="text-sm text-neutral-500">No students available. Create students first.</p>
            ) : (
              students.map((student) => (
                <div
                  key={student.id}
                  onClick={() => setSelectedStudentId(student.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition ${
                    selectedStudentId === student.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-neutral-200 hover:border-primary-200'
                  }`}
                >
                  <p className="font-semibold text-neutral-900">
                    {student.firstName} {student.lastName}
                  </p>
                  <p className="text-xs text-neutral-500">{student.email}</p>
                  <p className="text-xs text-neutral-400">{student.university?.name || 'No university'}</p>
                </div>
              ))
            )}
          </div>

          {/* Enroll Button */}
          <div className="mt-6">
            <button
              onClick={handleEnroll}
              disabled={!selectedStudentId || !selectedCourseId}
              className="w-full rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enroll Student in Course
            </button>
            {selectedStudentId && selectedCourseId && (
              <p className="mt-2 text-xs text-neutral-500 text-center">
                {students.find((s) => s.id === selectedStudentId)?.firstName}{' '}
                {students.find((s) => s.id === selectedStudentId)?.lastName} →{' '}
                {courses.find((c) => c.id === selectedCourseId)?.name}
              </p>
            )}
          </div>
        </section>

        {/* Right Section: Enrollment Table */}
        <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-card lg:col-span-1">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Enrollment Overview</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left py-2 px-3 font-semibold text-neutral-700">Student</th>
                  <th className="text-left py-2 px-3 font-semibold text-neutral-700">Email</th>
                  <th className="text-left py-2 px-3 font-semibold text-neutral-700">Enrolled Courses</th>
                  <th className="text-left py-2 px-3 font-semibold text-neutral-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-4 px-3 text-center text-neutral-500">
                      No students found
                    </td>
                  </tr>
                ) : (
                  students.map((student) => {
                    const enrollment = studentEnrollmentsMap.get(student.id)
                    const enrolledCourses = enrollment?.courses || []
                    return (
                      <tr key={student.id} className="border-b border-neutral-100">
                        <td className="py-3 px-3">
                          {student.firstName} {student.lastName}
                        </td>
                        <td className="py-3 px-3 text-neutral-600">{student.email}</td>
                        <td className="py-3 px-3">
                          {enrolledCourses.length > 0 ? (
                            <div className="space-y-1">
                              {enrolledCourses.map((course) => (
                                <span
                                  key={course.id}
                                  className="inline-block mr-2 mb-1 px-2 py-1 rounded-lg bg-primary-50 text-primary-700 text-xs"
                                >
                                  {course.name}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="text-neutral-400 text-xs">No enrollments</span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          {enrolledCourses.length > 0 && (
                            <div className="space-y-1">
                              {enrolledCourses.map((course) => (
                                <button
                                  key={course.id}
                                  onClick={() => handleUnenrollRequest(student.id, course.id)}
                                  className="block text-xs text-red-500 hover:text-red-700"
                                >
                                  Unenroll from {course.name}
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ConfirmDialog
        open={confirmState.open}
        message="Are you sure you want to unenroll this student from the course?"
        onCancel={() => setConfirmState({ open: false, payload: null })}
        onConfirm={handleUnenroll}
      />
      <Toast type={toast.type} message={toast.message} onClose={() => setToast({ ...toast, message: '' })} />
    </div>
  )
}

export default EnrollmentsPage
