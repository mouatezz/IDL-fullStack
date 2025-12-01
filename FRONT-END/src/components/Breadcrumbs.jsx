import { NavLink, useLocation } from 'react-router-dom'
import { Fragment } from 'react'
import { ChevronRight } from 'lucide-react'

const labelMap = {
  students: 'Students',
  courses: 'Courses',
  enrollments: 'Enrollments',
  chatbot: 'AI Assistant',
}

const Breadcrumbs = () => {
  const location = useLocation()
  const segments = location.pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => ({
      path: `/${segment}`,
      label: labelMap[segment] ?? segment,
    }))

  if (!segments.length) return null

  return (
    <nav className="mb-6 flex items-center gap-2 text-sm text-neutral-500" aria-label="Breadcrumb">
      <NavLink to="/" className="font-medium text-primary-600 hover:underline">
        Home
      </NavLink>
      {segments.map((segment) => (
        <Fragment key={segment.path}>
          <ChevronRight className="h-4 w-4 text-neutral-300" />
          <NavLink
            to={segment.path}
            className={({ isActive }) =>
              isActive ? 'font-semibold text-neutral-800' : 'text-neutral-500 hover:text-primary-600'
            }
          >
            {segment.label}
          </NavLink>
        </Fragment>
      ))}
    </nav>
  )
}

export default Breadcrumbs

