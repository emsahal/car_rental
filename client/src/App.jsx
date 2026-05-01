import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TestDriveBooking from './pages/TestDriveBooking';
import CarShowcase from './pages/CarShowcase';
import UserDashboard from './pages/UserDashboard';
import DealerDashboard from './pages/DealerDashboard';
import PageShell from './components/PageShell';
import ProtectedRoute from './components/ProtectedRoute';
import { ToastProvider } from './components/ToastProvider';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<PageShell />}>
              <Route index element={<Landing />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="test-drive" element={
                <ProtectedRoute>
                  <TestDriveBooking />
                </ProtectedRoute>
              } />
              <Route path="models" element={<CarShowcase />} />
              <Route path="dashboard" element={
                <ProtectedRoute requiredRole="customer">
                  <UserDashboard />
                </ProtectedRoute>
              } />
              <Route path="dealer-dashboard" element={
                <ProtectedRoute requiredRole="dealer">
                  <DealerDashboard />
                </ProtectedRoute>
              } />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
