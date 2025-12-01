import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'

const navItems = [
  { path: '/universities', label: 'Universities' },
  { path: '/students', label: 'Students' },
  { path: '/courses', label: 'Courses' },
  { path: '/enrollments', label: 'Enrollments' },
  { path: '/chatbot', label: 'AI Assistant' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const linkClasses = ({ isActive }) =>
    [
      'rounded-xl px-4 py-2 text-sm font-semibold transition hover:bg-primary-50',
      isActive ? 'bg-primary-100 text-primary-700' : 'text-neutral-600',
    ].join(' ')

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bold text-primary-700">
          <GraduationCap className="h-6 w-6" aria-hidden />
          Campus Management System
        </NavLink>
        <nav className="hidden gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClasses}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          aria-label="Toggle navigation"
          className="rounded-lg border border-neutral-200 p-2 text-neutral-600 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-neutral-100 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-4 py-2 text-sm font-semibold',
                    isActive ? 'bg-primary-100 text-primary-700' : 'text-neutral-700 hover:bg-neutral-50',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar

