import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import DoctorLayout from './components/layout/DoctorLayout';
import Home from './pages/Home';
import About from './pages/About';
import Feedback from './pages/Feedback';
import BookAppointment from './pages/BookAppointment';
import DoctorLogin from './pages/DoctorLogin';
import Dashboard from './pages/doctor/Dashboard';
import Appointments from './pages/doctor/Appointments';
import PatientList from './pages/doctor/PatientList';
import PatientDetail from './pages/doctor/PatientDetail';
import { AuthProvider } from './context/AuthContext';

function AppLayout() {
  const location = useLocation();
  const isDoctorRoute = location.pathname.startsWith('/doctor') && !location.pathname.startsWith('/doctor-login');

  return (
    <div className="page-layout">
      <Navbar />
      <div className="page-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/doctor-login" element={<DoctorLogin />} />

          {/* Doctor Routes (auth handled inside DoctorLayout) */}
          <Route path="/doctor" element={<AuthProvider><DoctorLayout /></AuthProvider>}>
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="patients" element={<PatientList />} />
            <Route path="patients/:id" element={<PatientDetail />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {!isDoctorRoute && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
