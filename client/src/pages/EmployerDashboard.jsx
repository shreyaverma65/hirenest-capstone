import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () =>
    api.get('/jobs/mine')
      .then(({ data }) => setJobs(data))
      .catch(() => toast.error('Could not load your jobs'))
      .finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job? This cannot be undone.')) return
    try {
      await api.delete(`/jobs/${id}`)
      toast.success('Job deleted')
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Your postings</h1>
        <Link to="/employer/post" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700">
          + Post a job
        </Link>
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}
      {!loading && jobs.length === 0 && <p className="text-gray-500">You have not posted anything yet.</p>}

      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job._id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-gray-900">{job.title}</h2>
              <p className="text-sm text-gray-500">{job.company} · {job.location} · {job.type}</p>
            </div>
            <div className="flex gap-2">
              <Link to={`/employer/jobs/${job._id}`} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-medium">
                View applicants
              </Link>
              <button onClick={() => handleDelete(job._id)} className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-sm font-medium">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}