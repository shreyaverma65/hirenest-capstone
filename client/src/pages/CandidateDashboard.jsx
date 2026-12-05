import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

const badge = {
  applied: 'bg-gray-100 text-gray-700',
  shortlisted: 'bg-emerald-100 text-emerald-700',
  interview: 'bg-amber-100 text-amber-700',
  rejected: 'bg-red-100 text-red-700',
}

export default function CandidateDashboard() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/applications/mine')
      .then(({ data }) => setApps(data))
      .catch(() => toast.error('Could not load applications'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My applications</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {!loading && apps.length === 0 && (
        <p className="text-gray-500">No applications yet. <Link to="/jobs" className="text-indigo-600 font-medium">Browse jobs</Link></p>
      )}

      <div className="space-y-3">
        {apps.map((a) => (
          <div key={a._id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              {a.jobId ? (
                <Link to={`/jobs/${a.jobId._id}`} className="font-semibold text-gray-900 hover:text-indigo-600">{a.jobId.title}</Link>
              ) : (
                <span className="font-semibold text-gray-500">Job removed</span>
              )}
              <p className="text-sm text-gray-500">{a.jobId?.company} · {a.jobId?.location}</p>
              <p className="text-xs text-gray-400 mt-1">Applied {new Date(a.createdAt).toLocaleDateString()}</p>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${badge[a.status]}`}>{a.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}