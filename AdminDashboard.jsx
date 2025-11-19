import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, FileText, Users, LogOut, AlertCircle } from 'lucide-react';
import axios from 'axios';

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalReports: 0,
    pendingReports: 0,
    totalUsers: 0
  });
  const [schoolInfo, setSchoolInfo] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData || !token) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'admin' && parsedUser.role !== 'super_admin') {
      navigate('/');
      return;
    }

    setUser(parsedUser);
    fetchStats(token);
    fetchSchoolInfo(token);
  }, [navigate]);

  const fetchStats = async (token) => {
    try {
      const response = await axios.get('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des statistiques');
    }
  };

  const fetchSchoolInfo = async (token) => {
    try {
      const res = await axios.get('/api/admin/school-info', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSchoolInfo(res.data);
    } catch (error) {
      console.error('Erreur chargement infos école');
    }
  };

  const copySchoolCode = () => {
    if (schoolInfo?.school_code) {
      navigator.clipboard.writeText(schoolInfo.school_code);
      alert('Code école copié !');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">SpeakFree Admin</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user.username} ({user.role})
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center text-red-600 hover:text-red-700 text-sm font-medium"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Administration</h1>
          {schoolInfo && (
            <div className="bg-white rounded-lg shadow p-4 mt-4">
              <h2 className="text-xl font-semibold text-blue-600 mb-2">
                🏫 {schoolInfo.name}
              </h2>
              {schoolInfo.school_code && (
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-700">Code de votre école :</span>
                  <span className="font-mono text-lg font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded">
                    {schoolInfo.school_code}
                  </span>
                  <button
                    onClick={copySchoolCode}
                    className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                  >
                    📋 Copier
                  </button>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Communiquez ce code à vos élèves, professeurs et parents pour faciliter leurs signalements.
              </p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Signalements totaux</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalReports}</p>
              </div>
              <FileText className="h-12 w-12 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">En attente</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingReports}</p>
              </div>
              <AlertCircle className="h-12 w-12 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Utilisateurs</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
              <Users className="h-12 w-12 text-green-600" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-bold text-gray-900">Actions rapides</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/admin-reports"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <FileText className="h-8 w-8 text-blue-600 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-900">Signalements</h3>
                <p className="text-sm text-gray-600">Consulter et traiter</p>
              </div>
            </Link>

            <Link
              to="/admin-users"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <Users className="h-8 w-8 text-green-600 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-900">Utilisateurs</h3>
                <p className="text-sm text-gray-600">Gérer les comptes</p>
              </div>
            </Link>

            <Link
              to="/schools"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <Users className="h-8 w-8 text-yellow-600 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-900">Écoles</h3>
                <p className="text-sm text-gray-600">Annuaire complet</p>
              </div>
            </Link>

            <Link
              to="/admin-ai-conversations"
              className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <FileText className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h3 className="font-semibold text-gray-900">Conversations IA</h3>
                <p className="text-sm text-gray-600">Historique Haniel</p>
              </div>
            </Link>

            {user.role === 'super_admin' && (
              <Link
                to="/super-admin"
                className="flex items-center p-4 border-2 border-purple-300 bg-purple-50 rounded-lg hover:border-purple-500 hover:bg-purple-100 transition"
              >
                <Shield className="h-8 w-8 text-purple-600 mr-4" />
                <div>
                  <h3 className="font-semibold text-gray-900">Super Admin</h3>
                  <p className="text-sm text-gray-600">Fonctions avancées</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
