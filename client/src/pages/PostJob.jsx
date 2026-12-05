import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function PostJob() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '', company: '', type: 'job', location: '', remote: false,
    salary: '', skills: '', deadline: '', description: '',
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title || !form.company || !form.location || !form.description) {
      return toast.error('Please fill all required fields')
    }
    setLoading(true)
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        deadline: form.deadline || undefined,
      }
      await api.post('/jobs', payload)
      toast.success('Job posted!')
      navigate('/employer')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not post job')
    } finally {
      setLoading(false)
    }
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-gray-200 space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Post a job or internship</h1>
        <input name="title" placeholder="Title *" value={form.title} onChange={handleChange} className={input} />
        <input name="company" placeholder="Company name *" value={form.company} onChange={handleChange} className={input} />
        <div className="grid grid-cols-2 gap-4">
          <select name="type" value={form.type} onChange={handleChange} className={input}>
            <option value="job">Job</option>
            <option value="internship">Internship</option>
          </select>
          <input name="location" placeholder="Location *" value={form.location} onChange={handleChange} className={input} />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" name="remote" checked={form.remote} onChange={handleChange} /> Remote
        </label>
        <input name="salary" placeholder="Salary / stipend (e.g. ₹20,000/month)" value={form.salary} onChange={handleChange} className={input} />
        <input name="skills" placeholder="Skills, comma separated (React, Node)" value={form.skills} onChange={handleChange} className={input} />
        <div>
          <label className="text-sm text-gray-600">Application deadline</label>
          <input name="deadline" type="date" value={form.deadline} onChange={handleChange} className={input} />
        </div>
        <textarea name="description" rows="5" placeholder="Description *" value={form.description} onChange={handleChange} className={input} />
        <button type="submit" disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60">
          {loading ? 'Posting...' : 'Post job'}
        </button>
      </form>
    </div>
  )
}