import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [filters, setFilters] = useState({ q: '', type: '', location: '', remote: '' })
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true)
      try {
        const params = { page }
        Object.entries(filters).forEach(([k, v]) => { if (v !== '') params[k] = v })
        const { data } = await api.get('/jobs', { params })
        setJobs(data.jobs)
        setPages(data.pages)
        setError('')
      } catch {
        setError('Could not load jobs. Is the server running?')
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [filters, page])

  const setFilter = (name, value) => {
    setPage(1)
    setFilters({ ...filters, [name]: value })
  }

  const input = 'border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500'

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Browse jobs & internships</h1>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <input className={input} placeholder="Search title or company" value={filters.q}
          onChange={(e) => setFilter('q', e.target.value)} />
        <select className={input} value={filters.type} onChange={(e) => setFilter('type', e.target.value)}>
          <option value="">All types</option>
          <option value="job">Job</option>
          <option value="internship">Internship</option>
        </select>
        <input className={input} placeholder="Location" value={filters.location}
          onChange={(e) => setFilter('location', e.target.value)} />
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={filters.remote === 'true'}
            onChange={(e) => setFilter('remote', e.target.checked ? 'true' : '')} />
          Remote only
        </label>
      </div>

      {loading && <p className="text-gray-500">Loading jobs...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && jobs.length === 0 && (
        <p className="text-gray-500">No jobs found. Try changing your filters.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <Link key={job._id} to={`/jobs/${job._id}`}
            className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${job.type === 'internship' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
              {job.type}
            </span>
            <h2 className="mt-3 text-lg font-semibold text-gray-900">{job.title}</h2>
            <p className="text-sm text-gray-600">{job.company}</p>
            <p className="text-sm text-gray-500 mt-1">
              {job.location}{job.remote ? ' · Remote' : ''}
            </p>
            {job.salary && <p className="text-sm text-gray-700 mt-2">{job.salary}</p>}
          </Link>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}
            className="px-3 py-1.5 rounded-lg bg-gray-100 disabled:opacity-40">Previous</button>
          <span className="text-sm text-gray-600">Page {page} of {pages}</span>
          <button disabled={page >= pages} onClick={() => setPage(page + 1)}
            className="px-3 py-1.5 rounded-lg bg-gray-100 disabled:opacity-40">Next</button>
        </div>
      )}
    </div>
  )
}