
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Jobs from './pages/Jobs'
import PostJob from './pages/PostJob'
import JobDetail from './pages/JobDetail'
import EmployerDashboard from './pages/EmployerDashboard'
import Applicants from './pages/Applicants'
import CandidateDashboard from './pages/CandidateDashboard'
import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'
const Placeholder = ({ name }) => (
  <div className="max-w-6xl mx-auto p-8 text-gray-600">{name} page coming soon</div>
)

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Navbar />
        <main className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/candidate" element={<ProtectedRoute roles={['candidate']}><CandidateDashboard /></ProtectedRoute>} />
            <Route path="/employer/post" element={<ProtectedRoute roles={['employer']}><PostJob /></ProtectedRoute>} />
            <Route path="/employer/jobs/:id" element={<ProtectedRoute roles={['employer']}><Applicants /></ProtectedRoute>} />
            <Route path="/employer" element={<ProtectedRoute roles={['employer']}><EmployerDashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="*" element={<Placeholder name="404 Not Found" />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  )
}