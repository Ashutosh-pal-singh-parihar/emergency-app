import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Learn from './pages/Learn'
import Drill from './pages/Drill'
import Emergency from './pages/Emergency'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={<ProtectedRoute><Dashboard /></ProtectedRoute>} 
            />
            <Route 
              path="/learn" 
              element={<ProtectedRoute><Learn /></ProtectedRoute>} 
            />
            <Route 
              path="/drill" 
              element={<ProtectedRoute><Drill /></ProtectedRoute>} 
            />
            <Route 
              path="/emergency" 
              element={<ProtectedRoute><Emergency /></ProtectedRoute>} 
            />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
