import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const badge = {
  applied: 'bg-gray-100 text-gray-700',
  shortlisted: 'bg-emerald-100 text-emerald-700',
  interview: 'bg-amber-100 text-amber-700',
  rejected: 'bg-red-100 text-red-700',
}

export default function Applicants() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/applications/job/${id}`)
      .then(({ data }) => { setJob(data.job); setApps(data.applications) })
      .catch((err) => toast.error(err.response?.data?.message || 'Could not load applicants'))
      .finally(() => setLoading(false))
  }, [id])

  const setStatus = async (appId, status) => {
    try {
      await api.put(`/applications/${appId}/status`, { status })
      setApps(apps.map((a) => (a._id === appId ? { ...a, status } : a)))
      toast.success('Status updated')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update')
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/employer" className="text-sm text-indigo-600">← Back to dashboard</Link>
      <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-6">Applicants{job ? `: ${job.title}` : ''}</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {!loading && apps.length === 0 && <p className="text-gray-500">No applications yet.</p>}

      <div className="space-y-3">
        {apps.map((a) => (
          <div key={a._id} className="bg-white border border-gray-200 rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-semibold text-gray-900">{a.candidateId?.name}</h2>
                <p className="text-sm text-gray-500">{a.candidateId?.email}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${badge[a.status]}`}>{a.status}</span>
            </div>
            {a.resumeLink && (
              <a href={a.resumeLink} target="_blank" rel="noreferrer" className="block mt-2 text-sm text-indigo-600 underline">View resume</a>
            )}
            {a.coverLetter && <p className="mt-2 text-sm text-gray-700 whitespace-pre-line">{a.coverLetter}</p>}
            <div className="flex flex-wrap gap-2 mt-3">
              <button onClick={() => setStatus(a._id, 'shortlisted')} className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium">Shortlist</button>
              <button onClick={() => setStatus(a._id, 'interview')} className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-sm font-medium">Interview</button>
              <button onClick={() => setStatus(a._id, 'rejected')} className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-sm font-medium">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}