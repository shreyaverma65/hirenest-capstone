
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'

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
            <Route path="/" element={<Placeholder name="Home" />} />
            <Route path="/jobs" element={<Placeholder name="Jobs" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/candidate" element={<ProtectedRoute roles={['candidate']}><Placeholder name="Candidate dashboard" /></ProtectedRoute>} />
            <Route path="/employer" element={<ProtectedRoute roles={['employer']}><Placeholder name="Employer dashboard" /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><Placeholder name="Admin dashboard" /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Placeholder name="Profile" /></ProtectedRoute>} />
            <Route path="*" element={<Placeholder name="404 Not Found" />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  )
}