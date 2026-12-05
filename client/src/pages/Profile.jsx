import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [name, setName] = useState(user.name)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) return toast.error('Name cannot be empty')
    if (newPassword && !currentPassword) return toast.error('Enter your current password')
    setLoading(true)
    try {
      const { data } = await api.put('/auth/profile', { name, currentPassword, newPassword })
      updateUser(data)
      setCurrentPassword('')
      setNewPassword('')
      toast.success('Profile updated')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile')
    } finally {
      setLoading(false)
    }
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-gray-200 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Account settings</h1>
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input value={user.email} disabled className={input + ' bg-gray-50 text-gray-500'} />
        </div>
        <div>
          <label className="text-sm text-gray-600">Role</label>
          <input value={user.role} disabled className={input + ' bg-gray-50 text-gray-500 capitalize'} />
        </div>
        <div>
          <label className="text-sm text-gray-600">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
        </div>
        <hr />
        <p className="text-sm font-medium text-gray-700">Change password (optional)</p>
        <input type="password" placeholder="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className={input} />
        <input type="password" placeholder="New password (min 6 chars)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={input} />
        <button type="submit" disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60">
          {loading ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  )
}