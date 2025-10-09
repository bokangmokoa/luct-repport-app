import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentMonitoringPage from './pages/student/MonitoringPage';
import StudentRatingPage from './pages/student/RatingPage';

// Lecturer Pages
import LecturerDashboard from './pages/lucturer/LecturerDashboard';
import LecturerClassesPage from './pages/lucturer/ClassesPage';
import LecturerReportsPage from './pages/lucturer/ReportsPage';
import LecturerReportFormPage from './pages/lucturer/ReportFormPage';
import LecturerMonitoringPage from './pages/lucturer/MonitoringPage';
import LecturerRatingPage from './pages/lucturer/RatingPage';

// PRL Pages
import PRlDashboard from './pages/prl/PRlDashboard';
import PRLCoursesPage from './pages/prl/CoursesPage';
import PRLReportsPage from './pages/prl/ReportsPage';
import PRLMonitoringPage from './pages/prl/MonitoringPage';
import PRLRatingPage from './pages/prl/RatingPage';

// PL Pages
import PLDashboard from './pages/pl/PLDashboard';
import PLCoursesPage from './pages/pl/CoursesPage';
import PLReportsPage from './pages/pl/ReportsPage';
import PLMonitoringPage from './pages/pl/MonitoringPage';
import PLClassesPage from './pages/pl/ClassesPage';
import PLLecturesPage from './pages/pl/LecturesPage';
import PLRatingPage from './pages/pl/RatingPage';

// 404
import NotFoundPage from './pages/NotFoundPage';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  console.log('ProtectedRoute Debug:', {
    user,
    loading,
    allowedRoles,
    userRole: user?.role,
    roleCheck: user?.role && allowedRoles?.includes(user.role)
  });

  if (loading) return <div>Loading...</div>;

  if (!user) {
    console.log('No user found, redirecting to login');
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    console.log(`User role "${user.role}" not in allowed roles:`, allowedRoles);
    return <Navigate to="/login" />;
  }

  return children;
};

const AppContent = () => {
  const { user } = useAuth();

  return (
    <>
      {user && <Header role={user.role} />}
      <div className="d-flex">
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Root Route */}
            <Route path="/" element={<Navigate to={user ? `/${user.role}/dashboard` : "/login"} />} />

            {/* Student Routes */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/monitoring"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentMonitoringPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/rating"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentRatingPage />
                </ProtectedRoute>
              }
            />

            {/* Lecturer Routes */}
            <Route
              path="/lecturer/dashboard"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/classes"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerClassesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/reports"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerReportsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/report-form"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerReportFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/report-form/edit/:id"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerReportFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/monitoring"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerMonitoringPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/lecturer/rating"
              element={
                <ProtectedRoute allowedRoles={['lecturer']}>
                  <LecturerRatingPage />
                </ProtectedRoute>
              }
            />

            {/* PRL Routes */}
            <Route
              path="/prl/dashboard"
              element={
                <ProtectedRoute allowedRoles={['prl']}>
                  <PRlDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prl/courses"
              element={
                <ProtectedRoute allowedRoles={['prl']}>
                  <PRLCoursesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prl/reports"
              element={
                <ProtectedRoute allowedRoles={['prl']}>
                  <PRLReportsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prl/monitoring"
              element={
                <ProtectedRoute allowedRoles={['prl']}>
                  <PRLMonitoringPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prl/rating"
              element={
                <ProtectedRoute allowedRoles={['prl']}>
                  <PRLRatingPage />
                </ProtectedRoute>
              }
            />

            {/* PL Routes */}
            <Route
              path="/pl/dashboard"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/courses"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLCoursesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/reports"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLReportsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/monitoring"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLMonitoringPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/classes"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLClassesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/lectures"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLLecturesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pl/rating"
              element={
                <ProtectedRoute allowedRoles={['pl']}>
                  <PLRatingPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
      {user && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;