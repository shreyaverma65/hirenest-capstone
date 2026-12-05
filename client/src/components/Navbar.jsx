import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const dashboardPath =
    user?.role === 'employer' ? '/employer'
    : user?.role === 'admin' ? '/admin'
    : '/candidate'

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600">HireNest</Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link to="/jobs" className="text-gray-700 hover:text-indigo-600">Browse Jobs</Link>
          {user ? (
            <>
              <Link to={dashboardPath} className="text-gray-700 hover:text-indigo-600">Dashboard</Link>
              <Link to="/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
              <button
                onClick={() => { logout(); navigate('/') }}
                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600">Login</Link>
              <Link to="/register" className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}