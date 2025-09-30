import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/layout/Navbar';
import HomePage from './components/home/HomePage';
import ChatbotPage from './components/chatbot/ChatbotPage';
import DocsPage from './components/docs/DocsPage';
import ProfilePage from './components/profile/ProfilePage';
import DoctorDashboard from './components/doctor/DoctorDashboard';
import DoctorProfile from './components/doctor/DoctorProfile';
import LoginForm from './components/auth/LoginForm';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      </div>
    );
  }
  
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {user && <Navbar />}
        <Routes>
          <Route path="/login" element={!user ? <LoginForm /> : <Navigate to="/" />} />
          <Route path="/" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <HomePage />}
            </ProtectedRoute>
          } />
          <Route path="/chatbot" element={
            <ProtectedRoute>
              <ChatbotPage />
            </ProtectedRoute>
          } />
          <Route path="/docs" element={
            <ProtectedRoute>
              <DocsPage />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorProfile /> : <ProfilePage />}
            </ProtectedRoute>
          } />
          <Route path="/patients" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />
          <Route path="/appointments" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />
          <Route path="/ai-insights" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              {user?.role === 'doctor' ? <DoctorDashboard /> : <Navigate to="/" />}
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;