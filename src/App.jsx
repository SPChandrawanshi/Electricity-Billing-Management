import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import DashboardLayout from './components/Layout/DashboardLayout';
import AdminDashboard from './pages/admin/Dashboard';
import OperatorDashboard from './pages/operator/Dashboard';
import ConsumerDashboard from './pages/consumer/Dashboard';
import Consumers from './pages/admin/Consumers';
import Billing from './pages/admin/Billing';
import Payments from './pages/admin/Payments';
import Reports from './pages/admin/Reports';
import Complaints from './pages/admin/Complaints';
import GenerateBill from './pages/operator/GenerateBill';
import ConsumerSearch from './pages/operator/ConsumerSearch';
import MyBills from './pages/consumer/MyBills';
import ConsumerPayments from './pages/consumer/Payments';
import RaiseComplaint from './pages/consumer/RaiseComplaint';
import Profile from './pages/consumer/Profile';
import Settings from './pages/admin/Settings';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="flex h-screen items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return children;
};

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="consumers" element={<Consumers />} />
        <Route path="billing" element={<Billing />} />
        <Route path="payments" element={<Payments />} />
        <Route path="reports" element={<Reports />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Operator Routes */}
      <Route path="/operator" element={
        <ProtectedRoute allowedRoles={['operator']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<OperatorDashboard />} />
        <Route path="generate-bill" element={<GenerateBill />} />
        <Route path="payments" element={<Payments />} /> {/* Reusing Admin Payment Page logic basically */}
        <Route path="consumers" element={<ConsumerSearch />} />
        <Route path="complaints" element={<Complaints />} /> {/* Reuse complaints view or create new? Reuse for now */}
      </Route>

      {/* Consumer Routes */}
      <Route path="/consumer" element={
        <ProtectedRoute allowedRoles={['consumer']}>
          <DashboardLayout />
        </ProtectedRoute>
      }>
        <Route index element={<ConsumerDashboard />} />
        <Route path="bills" element={<MyBills />} />
        <Route path="payments" element={<ConsumerPayments />} />
        <Route path="complaints" element={<RaiseComplaint />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
