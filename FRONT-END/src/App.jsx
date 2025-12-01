import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Breadcrumbs from './components/Breadcrumbs'
import UniversitiesPage from './pages/UniversitiesPage'
import StudentsPage from './pages/StudentsPage'
import CoursesPage from './pages/CoursesPage'
import EnrollmentsPage from './pages/EnrollmentsPage'
import ChatbotPage from './pages/ChatbotPage'

const Home = () => (
  <section className="rounded-3xl bg-white p-10 text-center shadow-card">
    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-500">Campus Student Management</p>
    <h1 className="mt-4 text-3xl font-semibold text-neutral-900">Choose a workspace to get started</h1>
    <p className="mt-2 text-neutral-500">
      Manage student records, courses, enrollments, and AI productivity tools with one consistent experience.
    </p>
  </section>
)

const NotFound = () => (
  <section className="rounded-3xl bg-white p-10 text-center shadow-card">
    <h1 className="text-3xl font-semibold text-neutral-900">Page not found</h1>
    <p className="mt-2 text-neutral-500">Please use the navigation bar to reach an available workspace.</p>
  </section>
)

const App = () => (
  <div className="min-h-screen bg-neutral-50">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Breadcrumbs />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/universities" element={<UniversitiesPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/enrollments" element={<EnrollmentsPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  </div>
)

export default App
