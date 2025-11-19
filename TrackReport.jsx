import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Search, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';

function TrackReport() {
  const [trackingCode, setTrackingCode] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.get(`/api/reports/track/${trackingCode}`);
      setReport(response.data);
    } catch (err) {
      setError('Code de suivi invalide ou signalement non trouvé');
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'nouveau': return 'bg-blue-100 text-blue-800';
      case 'en_cours': return 'bg-yellow-100 text-yellow-800';
      case 'resolu': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'nouveau': return 'Nouveau';
      case 'en_cours': return 'En cours de traitement';
      case 'resolu': return 'Résolu';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center mb-6">
            <Shield className="h-10 w-10 text-blue-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">SpeakFree</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Suivre un Signalement</h1>
          <p className="text-gray-600">Entrez votre code de suivi pour voir l'état de votre signalement</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                  className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: RPT-ABC123"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? 'Recherche...' : 'Rechercher'}
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {report && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <h3 className="text-lg font-semibold">Code: {report.tracking_code}</h3>
                  <p className="text-sm text-gray-500">
                    Créé le {new Date(report.created_at).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                  {getStatusText(report.status)}
                </span>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Type</h4>
                <p className="text-gray-700 capitalize">{report.type}</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                <p className="text-gray-700">{report.description}</p>
              </div>

              {report.admin_response && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Réponse de l'administration
                  </h4>
                  <p className="text-green-800">{report.admin_response}</p>
                </div>
              )}

              {!report.admin_response && report.status === 'nouveau' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                  <div className="text-sm text-blue-800">
                    Votre signalement a été reçu et est en attente de traitement. 
                    L'équipe administrative le prendra en charge dans les plus brefs délais.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900">
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TrackReport;
