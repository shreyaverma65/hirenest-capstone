import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all fields')
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    setLoading(true)
    try {
      const user = await register(form)
      toast.success('Account created!')
      navigate(user.role === 'employer' ? '/employer' : '/candidate')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div className="max-w-md mx-auto mt-16 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Create account</h1>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} className={input} />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className={input} />
        <input name="password" type="password" placeholder="Password (min 6 chars)" value={form.password} onChange={handleChange} className={input} />
        <select name="role" value={form.role} onChange={handleChange} className={input}>
          <option value="candidate">I'm looking for a job</option>
          <option value="employer">I'm hiring</option>
        </select>
        <button
          type="submit" disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? 'Creating...' : 'Sign up'}
        </button>
        <p className="text-sm text-gray-600 text-center">
          Already have an account? <Link to="/login" className="text-indigo-600 font-medium">Log in</Link>
        </p>
      </form>
    </div>
  )
}