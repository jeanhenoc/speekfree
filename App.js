import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages publiques
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterAdmin from './pages/RegisterAdmin';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import About from './pages/About';
import Terms from './pages/Terms';
import Guide from './pages/Guide';

// Signalements
import Report from './pages/Report';
import ReportUrgent from './pages/ReportUrgent';
import TrackReport from './pages/TrackReport';

// Écoles
import Schools from './pages/Schools';
import RegisterSchool from './pages/RegisterSchool';

// Utilisateur
import Profile from './pages/Profile';

// IA
import ChatIA from './pages/ChatIA';

// Administration
import AdminDashboard from './pages/AdminDashboard';
import AdminReports from './pages/AdminReports';
import AdminUsers from './pages/AdminUsers';
import AdminAIConversations from './pages/AdminAIConversations';

// Super Admin
import SuperAdmin from './pages/SuperAdmin';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Pages publiques */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register-admin" element={<RegisterAdmin />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/guide" element={<Guide />} />

          {/* Signalements */}
          <Route path="/report" element={<Report />} />
          <Route path="/report-urgent" element={<ReportUrgent />} />
          <Route path="/track-report" element={<TrackReport />} />

          {/* Écoles */}
          <Route path="/schools" element={<Schools />} />
          <Route path="/register-school" element={<RegisterSchool />} />

          {/* Utilisateur authentifié */}
          <Route path="/profile" element={<Profile />} />
          
          {/* IA */}
          <Route path="/chat-ia" element={<ChatIA />} />

          {/* Administration */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin-reports" element={<AdminReports />} />
          <Route path="/admin-users" element={<AdminUsers />} />
          <Route path="/admin-ai-conversations" element={<AdminAIConversations />} />

          {/* Super Admin */}
          <Route path="/super-admin" element={<SuperAdmin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
