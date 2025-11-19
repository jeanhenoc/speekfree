import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, FileText, AlertCircle, CheckCircle, Clock, Eye } from 'lucide-react';
import axios from 'axios';

function AdminReports() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [response, setResponse] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchReports(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, filter]);

  const fetchReports = async (token) => {
    try {
      const url = filter === 'all' ? '/api/admin/reports' : `/api/admin/reports?status=${filter}`;
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(res.data);
    } catch (error) {
      console.error('Erreur chargement signalements');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (reportId, newStatus) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`/api/admin/reports/${reportId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      fetchReports(token);
    } catch (error) {
      alert('Erreur lors de la mise à jour');
    }
  };

  const handleSendResponse = async (reportId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.put(`/api/admin/reports/${reportId}/response`,
        { response },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      setResponse('');
      setSelectedReport(null);
      fetchReports(token);
      alert('Réponse envoyée');
    } catch (error) {
      alert('Erreur lors de l\'envoi');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      'nouveau': 'bg-blue-100 text-blue-800',
      'en_cours': 'bg-yellow-100 text-yellow-800',
      'resolu': 'bg-green-100 text-green-800',
      'rejete': 'bg-red-100 text-red-800'
    };
    const labels = {
      'nouveau': 'Nouveau',
      'en_cours': 'En cours',
      'resolu': 'Résolu',
      'rejete': 'Rejeté'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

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
            <Link to="/admin" className="text-blue-600 hover:text-blue-700 font-medium">
              ← Retour au dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Signalements</h1>
          
          {/* Filtres */}
          <div className="flex space-x-2">
            {['all', 'nouveau', 'en_cours', 'resolu'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {f === 'all' ? 'Tous' : f === 'nouveau' ? 'Nouveaux' : f === 'en_cours' ? 'En cours' : 'Résolus'}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chargement...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Aucun signalement trouvé</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">
                          Code: {report.tracking_code}
                        </h3>
                        {getStatusBadge(report.status)}
                        {report.urgent && (
                          <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        Créé le {new Date(report.created_at).toLocaleString('fr-FR')}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedReport(selectedReport?.id === report.id ? null : report)}
                      className="text-blue-600 hover:text-blue-700 flex items-center"
                    >
                      <Eye className="h-5 w-5 mr-1" />
                      Détails
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      <strong>Type:</strong> <span className="capitalize">{report.type}</span>
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Description:</strong> {report.description.substring(0, 150)}
                      {report.description.length > 150 && '...'}
                    </p>
                  </div>

                  {selectedReport?.id === report.id && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold mb-3">Actions</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <button
                          onClick={() => handleUpdateStatus(report.id, 'en_cours')}
                          className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center"
                        >
                          <Clock className="h-4 w-4 mr-2" />
                          En cours
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(report.id, 'resolu')}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Résolu
                        </button>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">Réponse à l'utilisateur</label>
                        <textarea
                          value={response}
                          onChange={(e) => setResponse(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                          rows="3"
                          placeholder="Votre réponse..."
                        />
                        <button
                          onClick={() => handleSendResponse(report.id)}
                          disabled={!response}
                          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                        >
                          Envoyer la réponse
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminReports;
