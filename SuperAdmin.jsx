import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, School, Users, FileText, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';

function SuperAdmin() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const [pendingSchools, setPendingSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!userData || !token) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'super_admin') {
      navigate('/admin');
      return;
    }

    setUser(parsedUser);
    fetchData(token);
  }, [navigate]);

  const fetchData = async (token) => {
    try {
      const [statsRes, schoolsRes] = await Promise.all([
        axios.get('/api/super-admin/stats', {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get('/api/super-admin/schools/pending', {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      setStats(statsRes.data);
      setPendingSchools(schoolsRes.data);
    } catch (error) {
      console.error('Erreur chargement données');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveSchool = async (schoolId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`/api/super-admin/schools/${schoolId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(token);
      alert('École approuvée avec succès');
    } catch (error) {
      alert('Erreur lors de l\'approbation');
    }
  };

  const handleRejectSchool = async (schoolId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir rejeter cette demande ?')) return;
    
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`/api/super-admin/schools/${schoolId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData(token);
      alert('Demande rejetée');
    } catch (error) {
      alert('Erreur lors du rejet');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8" />
              <span className="ml-2 text-xl font-bold">Super Admin Dashboard</span>
            </div>
            <Link to="/admin" className="text-white hover:text-blue-100 font-medium">
              ← Dashboard Admin
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Tableau de bord Super Admin</h1>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chargement...</p>
          </div>
        ) : (
          <>
            {/* Stats globales */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Écoles</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalSchools || 0}</p>
                  </div>
                  <School className="h-12 w-12 text-blue-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Utilisateurs</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalUsers || 0}</p>
                  </div>
                  <Users className="h-12 w-12 text-green-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Signalements</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalReports || 0}</p>
                  </div>
                  <FileText className="h-12 w-12 text-purple-600" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Taux résolution</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.resolutionRate || 0}%</p>
                  </div>
                  <TrendingUp className="h-12 w-12 text-yellow-600" />
                </div>
              </div>
            </div>

            {/* Demandes d'écoles en attente */}
            <div className="bg-white rounded-lg shadow-md mb-8">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-bold text-gray-900">
                  Demandes d'inscription d'écoles ({pendingSchools.length})
                </h2>
              </div>
              {pendingSchools.length === 0 ? (
                <div className="p-12 text-center">
                  <School className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Aucune demande en attente</p>
                </div>
              ) : (
                <div className="divide-y">
                  {pendingSchools.map((school) => (
                    <div key={school.id} className="p-6 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">{school.name}</h3>
                          <div className="space-y-1 text-sm text-gray-600">
                            <p><strong>Adresse:</strong> {school.address}, {school.city} {school.postal_code}</p>
                            <p><strong>Email:</strong> {school.contact_email}</p>
                            <p><strong>Téléphone:</strong> {school.contact_phone}</p>
                            <p><strong>Directeur:</strong> {school.principal_name}</p>
                            <p><strong>Demande faite le:</strong> {new Date(school.created_at).toLocaleString('fr-FR')}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button
                            onClick={() => handleApproveSchool(school.id)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approuver
                          </button>
                          <button
                            onClick={() => handleRejectSchool(school.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center"
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Rejeter
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions rapides */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-bold text-gray-900">Actions rapides</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/admin-reports"
                  className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50"
                >
                  <FileText className="h-8 w-8 text-blue-600 mr-4" />
                  <div>
                    <h3 className="font-semibold">Tous les signalements</h3>
                    <p className="text-sm text-gray-600">Vue globale</p>
                  </div>
                </Link>

                <Link
                  to="/admin-users"
                  className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50"
                >
                  <Users className="h-8 w-8 text-green-600 mr-4" />
                  <div>
                    <h3 className="font-semibold">Tous les utilisateurs</h3>
                    <p className="text-sm text-gray-600">Gestion globale</p>
                  </div>
                </Link>

                <Link
                  to="/schools"
                  className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50"
                >
                  <School className="h-8 w-8 text-purple-600 mr-4" />
                  <div>
                    <h3 className="font-semibold">Toutes les écoles</h3>
                    <p className="text-sm text-gray-600">Annuaire complet</p>
                  </div>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SuperAdmin;
