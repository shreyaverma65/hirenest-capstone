import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const steps = [
  { n: '1', t: 'Create your profile', d: 'Sign up as a candidate or an employer in under a minute.' },
  { n: '2', t: 'Find or post roles', d: 'Search jobs and internships, or publish your own openings.' },
  { n: '3', t: 'Apply and track', d: 'Apply with a resume link and follow your status live.' },
]

export default function Home() {
  const { user } = useAuth()
  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">Find your next job or internship</h1>
          <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">
            HireNest connects students and professionals with employers who are hiring right now.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/jobs" className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50">Browse jobs</Link>
            {!user && (
              <Link to="/register" className="border border-white/60 px-6 py-3 rounded-lg font-semibold hover:bg-white/10">Create account</Link>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">How it works</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="bg-white border border-gray-200 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center">{s.n}</div>
              <h3 className="mt-4 font-semibold text-gray-900">{s.t}</h3>
              <p className="mt-1 text-sm text-gray-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        © 2026 HireNest. Built as a MERN capstone project.
      </footer>
    </div>
  )
}