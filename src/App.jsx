import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/public/Home';
import PublicCollections from './pages/public/PublicCollections';
import PublicCatalogues from './pages/public/PublicCatalogues';
import ContactPage from './pages/public/ContactPage';
import AdminLayout from './layouts/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import ManageTiles from './pages/admin/ManageTiles';
import Collections from './pages/admin/Collections';
import Catalogues from './pages/admin/Catalogues';
import Enquiries from './pages/admin/Enquiries';
import Settings from './pages/admin/Settings';
import ProtectedRoute from './routes/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import { LeadCaptureProvider } from './context/LeadCaptureContext';

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <LeadCaptureProvider>
          <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<PublicCollections />} />
        <Route path="/catalogues" element={<PublicCatalogues />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Login Route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Routes */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="tiles" element={<ManageTiles />} />
          <Route path="collections" element={<Collections />} />
          <Route path="catalogues" element={<Catalogues />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </LeadCaptureProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
