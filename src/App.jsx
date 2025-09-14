

import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ContractDetail from './pages/ContractDetail.jsx';
import { useAuth } from './context/AuthContex.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      {/* ✅ Add this route */}
      <Route path="/contracts/:id" element={<ContractDetail />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

