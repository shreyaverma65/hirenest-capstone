import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function JobDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ coverLetter: '', resumeLink: '' })
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(({ data }) => setJob(data))
      .catch(() => setJob(null))
      .finally(() => setLoading(false))
  }, [id])

  const handleApply = async (e) => {
    e.preventDefault()
    setApplying(true)
    try {
      await api.post(`/applications/${id}`, form)
      toast.success('Application submitted!')
      setApplied(true)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not apply')
    } finally {
      setApplying(false)
    }
  }

  const input = 'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'

  if (loading) return <p className="max-w-3xl mx-auto p-8 text-gray-500">Loading...</p>
  if (!job) return <p className="max-w-3xl mx-auto p-8 text-gray-600">Job not found. <Link to="/jobs" className="text-indigo-600">Back to jobs</Link></p>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${job.type === 'internship' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>{job.type}</span>
        <h1 className="mt-3 text-2xl font-bold text-gray-900">{job.title}</h1>
        <p className="text-gray-600">{job.company}</p>
        <p className="text-sm text-gray-500 mt-1">{job.location}{job.remote ? ' · Remote' : ''}</p>
        {job.salary && <p className="text-gray-800 mt-2">{job.salary}</p>}
        {job.deadline && <p className="text-sm text-gray-500 mt-1">Apply by {new Date(job.deadline).toLocaleDateString()}</p>}
        {job.skills?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {job.skills.map((s) => <span key={s} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">{s}</span>)}
          </div>
        )}
        <p className="mt-4 text-gray-700 whitespace-pre-line">{job.description}</p>
      </div>

      {!user && (
        <p className="text-gray-600">
          <Link to="/login" className="text-indigo-600 font-medium">Log in</Link> as a candidate to apply.
        </p>
      )}

      {user?.role === 'candidate' && (
        applied ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl p-5">
            Application sent. Track it in your <Link to="/candidate" className="font-medium underline">dashboard</Link>.
          </div>
        ) : (
          <form onSubmit={handleApply} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Apply for this role</h2>
            <input className={input} placeholder="Resume link (Google Drive / LinkedIn / portfolio)"
              value={form.resumeLink} onChange={(e) => setForm({ ...form, resumeLink: e.target.value })} />
            <textarea className={input} rows="4" placeholder="Cover note"
              value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })} />
            <button type="submit" disabled={applying}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60">
              {applying ? 'Submitting...' : 'Submit application'}
            </button>
          </form>
        )
      )}
    </div>
  )
}