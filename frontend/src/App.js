import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NormalLogin from './components/NormalLogin';
import Register from './components/Register';
import NormalDashboard from './components/NormalDashboard';
import NormalMemberList from './components/NormalMemberList';
import AddMember from './components/AddMember';
import EditMember from './components/EditMember';
import './AppNormal.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App" style={{ zoom: '110%' }}>
          <Routes>
            <Route path="/login" element={<NormalLogin />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <NormalDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/members"
              element={
                <ProtectedRoute>
                  <NormalMemberList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-member"
              element={
                <ProtectedRoute>
                  <AddMember />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-member/:id"
              element={
                <ProtectedRoute>
                  <EditMember />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
