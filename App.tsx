import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PublicLayout, DashboardLayout } from './pages/Layouts';
import { HomePage, LoginPage, RegisterPage, SearchPage, DonationRequestsPage, RequestDetailsPage, BlogsPage } from './pages/PublicPages';
import { DashboardHome, ProfilePage, CreateRequestPage, MyRequestsPage, FundingPage } from './pages/DashboardPages';
import { AllUsersPage, ContentManagementPage } from './pages/AdminPages';
import { UserRole } from './types';

// Protected Route Wrapper
interface ProtectedRouteProps {
  children?: React.ReactNode;
  allowedRoles?: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <div className="p-8 text-center text-red-600">Access Denied: You do not have permission to view this page.</div>;
  }
  return <>{children}</>;
};

const App = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/donation-requests" element={<DonationRequestsPage />} />
            <Route path="/donation-request/:id" element={<RequestDetailsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
          </Route>

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<ProfilePage />} />
            
            {/* Donor Routes */}
            <Route path="my-donation-requests" element={
              <ProtectedRoute allowedRoles={[UserRole.DONOR]}>
                <MyRequestsPage />
              </ProtectedRoute>
            } />
            <Route path="create-donation-request" element={
              <ProtectedRoute allowedRoles={[UserRole.DONOR]}>
                <CreateRequestPage />
              </ProtectedRoute>
            } />
            <Route path="funding" element={
              <ProtectedRoute allowedRoles={[UserRole.DONOR]}>
                <FundingPage />
              </ProtectedRoute>
            } />
            <Route path="view-request/:id" element={<RequestDetailsPage />} />

            {/* Admin/Volunteer Routes */}
            <Route path="all-blood-donation-request" element={
               <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.VOLUNTEER]}>
                 <DonationRequestsPage /> 
                 {/* Reusing public page for demo simplicity, ideally separate admin view */}
               </ProtectedRoute>
            } />
            <Route path="content-management" element={
               <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.VOLUNTEER]}>
                 <ContentManagementPage />
               </ProtectedRoute>
            } />

             {/* Admin Only */}
             <Route path="all-users" element={
               <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                 <AllUsersPage />
               </ProtectedRoute>
            } />
          </Route>
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;