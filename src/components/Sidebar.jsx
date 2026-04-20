import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkBase = 'rounded-xl px-3 py-2 text-sm font-medium transition'

export default function Sidebar() {
  const { logout } = useAuth()

  return (
    <aside className="w-full border-b border-violet-100 bg-white p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <h1 className="text-xl font-bold text-violet-700">FocusFlow</h1>
      <p className="mt-1 text-sm text-slate-500">Smart daily work planner</p>

      <nav className="mt-6 flex flex-wrap gap-2 md:flex-col">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'}`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/today"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'}`
          }
        >
          Today&apos;s Plan
        </NavLink>
        <NavLink
          to="/focus"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'}`
          }
        >
          Focus Timer
        </NavLink>
        <NavLink
          to="/insights"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'}`
          }
        >
          Insights
        </NavLink>
      </nav>

      <button
        className="mt-6 rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700"
        onClick={logout}
      >
        Logout
      </button>
    </aside>
  )
}
