import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';

import Landing from './pages/Landing';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

import AdminLayout from './layouts/AdminLayout';
import DonorLayout from './layouts/DonorLayout';
import PatientLayout from './layouts/PatientLayout';
import HospitalLayout from './layouts/HospitalLayout';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminDonors from './pages/admin/AdminDonors';
import AdminPatients from './pages/admin/AdminPatients';
import AdminHospitals from './pages/admin/AdminHospitals';
import AdminStock from './pages/admin/AdminStock';
import AdminRequests from './pages/admin/AdminRequests';
import AdminAnalytics from './pages/admin/AdminAnalytics';
import AdminReports from './pages/admin/AdminReports';

import DonorDashboard from './pages/donor/DonorDashboard';
import DonorRequests from './pages/donor/DonorRequests';
import DonorHistory from './pages/donor/DonorHistory';
import DonorCertificate from './pages/donor/DonorCertificate';

import PatientDashboard from './pages/patient/PatientDashboard';
import BloodSearch from './pages/patient/BloodSearch';
import PatientRequests from './pages/patient/PatientRequests';

import HospitalDashboard from './pages/hospital/HospitalDashboard';
import HospitalStock from './pages/hospital/HospitalStock';
import HospitalRequests from './pages/hospital/HospitalRequests';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
          <BrowserRouter>
            <ToastContainer />
            <Routes>
              {/* Public */}
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Admin */}
              <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/donors" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminDonors /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/patients" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminPatients /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/hospitals" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminHospitals /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/stock" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminStock /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/requests" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminRequests /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/analytics" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminAnalytics /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><AdminLayout><AdminReports /></AdminLayout></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute roles={['admin']}><AdminLayout><Settings /></AdminLayout></ProtectedRoute>} />

              {/* Donor */}
              <Route path="/donor/dashboard" element={<ProtectedRoute roles={['donor']}><DonorLayout><DonorDashboard /></DonorLayout></ProtectedRoute>} />
              <Route path="/donor/requests" element={<ProtectedRoute roles={['donor']}><DonorLayout><DonorRequests /></DonorLayout></ProtectedRoute>} />
              <Route path="/donor/history" element={<ProtectedRoute roles={['donor']}><DonorLayout><DonorHistory /></DonorLayout></ProtectedRoute>} />
              <Route path="/donor/certificate" element={<ProtectedRoute roles={['donor']}><DonorLayout><DonorCertificate /></DonorLayout></ProtectedRoute>} />
              <Route path="/donor/profile" element={<ProtectedRoute roles={['donor']}><DonorLayout><Profile /></DonorLayout></ProtectedRoute>} />

              {/* Patient */}
              <Route path="/patient/dashboard" element={<ProtectedRoute roles={['patient']}><PatientLayout><PatientDashboard /></PatientLayout></ProtectedRoute>} />
              <Route path="/patient/search" element={<ProtectedRoute roles={['patient']}><PatientLayout><BloodSearch /></PatientLayout></ProtectedRoute>} />
              <Route path="/patient/requests" element={<ProtectedRoute roles={['patient']}><PatientLayout><PatientRequests /></PatientLayout></ProtectedRoute>} />
              <Route path="/patient/profile" element={<ProtectedRoute roles={['patient']}><PatientLayout><Profile /></PatientLayout></ProtectedRoute>} />

              {/* Hospital */}
              <Route path="/hospital/dashboard" element={<ProtectedRoute roles={['hospital']}><HospitalLayout><HospitalDashboard /></HospitalLayout></ProtectedRoute>} />
              <Route path="/hospital/stock" element={<ProtectedRoute roles={['hospital']}><HospitalLayout><HospitalStock /></HospitalLayout></ProtectedRoute>} />
              <Route path="/hospital/requests" element={<ProtectedRoute roles={['hospital']}><HospitalLayout><HospitalRequests /></HospitalLayout></ProtectedRoute>} />
              <Route path="/hospital/profile" element={<ProtectedRoute roles={['hospital']}><HospitalLayout><Profile /></HospitalLayout></ProtectedRoute>} />

              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;