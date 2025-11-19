import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertCircle, Upload } from 'lucide-react';
import axios from 'axios';

function Report() {
  const [formData, setFormData] = useState({
    type: 'harcelement',
    description: '',
    location: '',
    date: '',
    witnesses: '',
    urgent: false,
    reporterName: '',
    reporterClass: ''
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });
      files.forEach(file => {
        data.append('files', file);
      });

      const response = await axios.post('/api/reports', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setTrackingCode(response.data.tracking_code);
    } catch (error) {
      alert('Erreur lors de l\'envoi du signalement');
    } finally {
      setLoading(false);
    }
  };

  if (trackingCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <Shield className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Signalement envoyé !</h2>
          <p className="text-gray-600 mb-6">
            Votre signalement a été reçu. Voici votre code de suivi :
          </p>
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <p className="text-2xl font-mono font-bold text-blue-600">{trackingCode}</p>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            Conservez ce code pour suivre l'évolution de votre signalement
          </p>
          <div className="space-y-3">
            <Link 
              to={`/track-report?code=${trackingCode}`}
              className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Suivre mon signalement
            </Link>
            <Link 
              to="/"
              className="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center mb-6">
            <Shield className="h-10 w-10 text-blue-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">SpeakFree</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Faire un Signalement</h1>
          <p className="text-gray-600">Votre identité restera anonyme</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Votre sécurité est notre priorité</p>
              <p>Aucune information permettant de vous identifier ne sera collectée.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type de signalement *
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="harcelement">Harcèlement</option>
                <option value="violence">Violence physique</option>
                <option value="cyberharcelement">Cyberharcèlement</option>
                <option value="discrimination">Discrimination</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description détaillée *
              </label>
              <textarea
                required
                rows="6"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Décrivez ce qui s'est passé..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lieu de l'incident
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Cour de récréation, salle de classe..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de l'incident
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fichiers (preuves)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                <label className="cursor-pointer">
                  <span className="text-blue-600 hover:underline">Choisir des fichiers</span>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                    className="hidden"
                    accept="image/*,video/*,.pdf"
                  />
                </label>
                {files.length > 0 && (
                  <p className="mt-2 text-sm text-gray-600">{files.length} fichier(s) sélectionné(s)</p>
                )}
              </div>
            </div>

            {/* Informations personnelles optionnelles */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">👤 Informations personnelles (Optionnel)</h3>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                <p className="text-sm text-yellow-800">
                  ℹ️ Si tu souhaites être contacté directement par l'école, tu peux fournir ton nom et ta classe. 
                  <strong className="block mt-1">Ceci reste optionnel et ne change rien à l'anonymat de ton signalement.</strong>
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ton nom complet (optionnel)
                  </label>
                  <input
                    type="text"
                    value={formData.reporterName}
                    onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Jean Dupont"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ta classe (optionnel)
                  </label>
                  <input
                    type="text"
                    value={formData.reporterClass}
                    onChange={(e) => setFormData({ ...formData, reporterClass: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 3ème A, Seconde B"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="urgent"
                checked={formData.urgent}
                onChange={(e) => setFormData({ ...formData, urgent: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="urgent" className="ml-2 block text-sm text-gray-700">
                Situation urgente nécessitant une intervention immédiate
              </label>
            </div>

            {/* Note anonymat */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <p className="text-sm text-blue-800">
                <strong>🔒 Rappel :</strong> Ton signalement reste confidentiel. 
                Ne donne PAS ton nom dans la description du signalement si tu souhaites rester complètement anonyme.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
            >
              {loading ? 'Envoi en cours...' : 'Envoyer le signalement'}
            </button>
          </form>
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

export default Report;
