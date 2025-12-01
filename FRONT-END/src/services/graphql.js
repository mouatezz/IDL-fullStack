import { ApolloClient, InMemoryCache, HttpLink, gql } from '@apollo/client'

// GraphQL Gateway URL
const httpLink = new HttpLink({
  uri: 'http://localhost:8090/api/graphql/graphql',
})

// Create Apollo Client
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
})

// ==================== QUERIES ====================

export const GET_UNIVERSITIES = gql`
  query GetUniversities {
    universities {
      id
      name
      location
      students {
        id
        firstName
        lastName
        email
      }
    }
  }
`

export const GET_UNIVERSITY = gql`
  query GetUniversity($id: ID!) {
    university(id: $id) {
      id
      name
      location
      students {
        id
        firstName
        lastName
        email
      }
    }
  }
`

export const GET_STUDENTS = gql`
  query GetStudents {
    students {
      id
      firstName
      lastName
      email
      university {
        id
        name
        location
      }
      studentCourses {
        id
        course {
          id
          name
          instructor
          category
          schedule
        }
      }
    }
  }
`

export const GET_STUDENT = gql`
  query GetStudent($id: ID!) {
    student(id: $id) {
      id
      firstName
      lastName
      email
      university {
        id
        name
        location
      }
      studentCourses {
        id
        course {
          id
          name
          instructor
          category
          schedule
        }
      }
    }
  }
`

export const SEARCH_STUDENTS = gql`
  query SearchStudents($query: String!) {
    searchStudents(query: $query) {
      id
      firstName
      lastName
      email
      university {
        id
        name
      }
    }
  }
`

export const GET_STUDENTS_BY_UNIVERSITY = gql`
  query GetStudentsByUniversity($universityId: ID!) {
    studentsByUniversity(universityId: $universityId) {
      id
      firstName
      lastName
      email
      university {
        id
        name
      }
    }
  }
`

export const GET_COURSES = gql`
  query GetCourses {
      courses {
      id
      name
      instructor
      category
      schedule
      studentCourses {
        id
        student {
          id
          firstName
          lastName
          email
        }
      }
    }
  }
`

export const GET_COURSE = gql`
  query GetCourse($id: ID!) {
    course(id: $id) {
      id
      name
      instructor
      category
      schedule
      studentCourses {
        id
        student {
          id
          firstName
          lastName
          email
        }
      }
    }
  }
`

export const SEARCH_COURSES = gql`
  query SearchCourses($query: String!) {
    searchCourses(query: $query) {
      id
      name
      instructor
      category
      schedule
    }
  }
`

export const GET_STUDENT_COURSES = gql`
  query GetStudentCourses {
    studentCourses {
      id
      studentId
      student {
        id
        firstName
        lastName
        email
      }
      course {
        id
        name
        instructor
        category
        schedule
      }
    }
  }
`

export const GET_COURSES_BY_STUDENT = gql`
  query GetCoursesByStudent($studentId: ID!) {
    coursesByStudent(studentId: $studentId) {
      id
      name
      instructor
      category
      schedule
    }
  }
`

export const GET_STUDENTS_BY_COURSE = gql`
  query GetStudentsByCourse($courseId: ID!) {
    studentsByCourse(courseId: $courseId) {
      id
      firstName
      lastName
      email
      university {
        id
        name
      }
    }
  }
`

// ==================== MUTATIONS ====================

export const CREATE_UNIVERSITY = gql`
  mutation CreateUniversity($input: UniversityInput!) {
    createUniversity(input: $input) {
      id
      name
      location
    }
  }
`

export const UPDATE_UNIVERSITY = gql`
  mutation UpdateUniversity($id: ID!, $input: UniversityInput!) {
    updateUniversity(id: $id, input: $input) {
      id
      name
      location
    }
  }
`

export const DELETE_UNIVERSITY = gql`
  mutation DeleteUniversity($id: ID!) {
    deleteUniversity(id: $id)
  }
`

export const CREATE_STUDENT = gql`
  mutation CreateStudent($input: StudentInput!) {
    createStudent(input: $input) {
      id
      firstName
      lastName
      email
      university {
        id
        name
        location
      }
    }
  }
`

export const UPDATE_STUDENT = gql`
  mutation UpdateStudent($id: ID!, $input: StudentInput!) {
    updateStudent(id: $id, input: $input) {
      id
      firstName
      lastName
      email
      university {
        id
        name
        location
      }
    }
  }
`

export const DELETE_STUDENT = gql`
  mutation DeleteStudent($id: ID!) {
    deleteStudent(id: $id)
  }
`

export const CREATE_COURSE = gql`
  mutation CreateCourse($input: CourseInput!) {
    createCourse(input: $input) {
      id
      name
      instructor
      category
      schedule
    }
  }
`

export const UPDATE_COURSE = gql`
  mutation UpdateCourse($id: ID!, $input: CourseInput!) {
    updateCourse(id: $id, input: $input) {
      id
      name
      instructor
      category
      schedule
    }
  }
`

export const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`

export const ENROLL_STUDENT = gql`
  mutation EnrollStudent($input: StudentCourseInput!) {
    enrollStudent(input: $input) {
      id
      studentId
      student {
        id
        firstName
        lastName
        email
      }
      course {
        id
        name
        instructor
      }
    }
  }
`

export const UNENROLL_STUDENT = gql`
  mutation UnenrollStudent($studentId: ID!, $courseId: ID!) {
    unenrollStudent(studentId: $studentId, courseId: $courseId)
  }
`

export const TRANSLATE_TEXT = gql`
  mutation TranslateText($input: TranslateInput!) {
    translateText(input: $input) {
      input
      translated
      targetLanguage
    }
  }
`

export const SUMMARIZE_TEXT = gql`
  mutation SummarizeText($input: SummarizeInput!) {
    summarizeText(input: $input) {
      input
      summary
    }
  }
`

export default client
