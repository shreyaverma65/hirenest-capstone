import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/users')
      .then(({ data }) => setUsers(data))
      .catch(() => toast.error('Could not load users'))
      .finally(() => setLoading(false))
  }, [])

  const toggle = async (u) => {
    const action = u.isActive ? 'deactivate' : 'activate'
    if (!window.confirm(`Are you sure you want to ${action} ${u.name}?`)) return
    try {
      const { data } = await api.put(`/admin/users/${u._id}/toggle`)
      setUsers(users.map((x) => (x._id === u._id ? { ...x, isActive: data.isActive } : x)))
      toast.success('User updated')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update user')
    }
  }

  const count = (role) => users.filter((u) => u.role === role).length

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Admin dashboard</h1>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {['candidate', 'employer', 'admin'].map((r) => (
          <div key={r} className="bg-white border border-gray-200 rounded-2xl p-4">
            <p className="text-2xl font-bold text-indigo-600">{count(r)}</p>
            <p className="text-sm text-gray-500 capitalize">{r}s</p>
          </div>
        ))}
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}

      <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium text-gray-900">{u.name}</td>
                <td className="px-4 py-3 text-gray-600">{u.email}</td>
                <td className="px-4 py-3 capitalize">{u.role}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${u.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {u.isActive ? 'Active' : 'Deactivated'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => toggle(u)} className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium">
                    {u.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}