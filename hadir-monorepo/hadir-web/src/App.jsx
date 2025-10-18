import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import GroupsPage from './pages/GroupsPage';
import JoinGroupPage from './pages/JoinGroupPage'; // Import the new page
import { getCurrentUserToken } from './services/api';

function App() {
  const token = getCurrentUserToken();
  const isAuthenticated = !!token; // Convert token string to boolean

  return (
    <Router>
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard/groups"
          element={isAuthenticated ? <GroupsPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/dashboard/join"
          element={isAuthenticated ? <JoinGroupPage /> : <Navigate to="/login" />}
        />

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
