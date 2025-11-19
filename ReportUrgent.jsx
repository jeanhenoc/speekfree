import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Upload, CheckCircle, Phone } from 'lucide-react';
import axios from 'axios';

function ReportUrgent() {
  const [formData, setFormData] = useState({
    type: 'violence_physique',
    description: '',
    location: '',
    date: '',
    witnesses: '',
    dangerLevel: 'tres_urgent'
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = new FormData();
      submitData.append('type', formData.type);
      submitData.append('description', formData.description);
      submitData.append('location', formData.location);
      submitData.append('date', formData.date);
      submitData.append('witnesses', formData.witnesses);
      submitData.append('urgent', 'true');
      submitData.append('danger_level', formData.dangerLevel);

      files.forEach(file => {
        submitData.append('files', file);
      });

      const response = await axios.post('/api/reports', submitData, {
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
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-xl p-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Signalement urgent envoyé !
            </h2>
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6 mb-6">
              <p className="text-lg font-bold text-red-900 mb-2">
                ⚠️ SITUATION D'URGENCE DÉTECTÉE
              </p>
              <p className="text-red-800 mb-4">
                Les autorités compétentes ont été alertées immédiatement.
              </p>
              <p className="text-sm text-red-700">
                Si vous ou quelqu'un est en danger immédiat, appelez également :
              </p>
              <div className="mt-3 space-y-2">
                <p className="font-bold text-red-900">🚨 Police : 110 / 111 / 170</p>
                <p className="font-bold text-red-900">🚑 Pompiers : 180</p>
                <p className="font-bold text-red-900">📞 Urgences médicales : contactez l'hôpital le plus proche</p>
              </div>
            </div>
            
            <div className="bg-blue-50 border-2 border-blue-500 rounded-lg p-6 mb-6">
              <p className="text-gray-700 mb-3">Votre code de suivi :</p>
              <p className="text-4xl font-bold text-blue-600 mb-4 tracking-wider font-mono">
                {trackingCode}
              </p>
              <p className="text-sm text-gray-600">
                Conservez ce code précieusement pour suivre votre signalement
              </p>
            </div>

            <div className="space-y-3">
              <Link
                to={`/track-report?code=${trackingCode}`}
                className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Suivre mon signalement
              </Link>
              <Link
                to="/"
                className="block w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-red-600 hover:text-red-700 font-medium">
            ← Retour à l'accueil
          </Link>
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 mb-4">
            <AlertTriangle className="h-12 w-12 text-red-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Signalement URGENT</h1>
          <p className="text-lg text-red-700 font-semibold">
            ⚠️ Pour situations nécessitant une intervention immédiate
          </p>
        </div>

        <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6 mb-6">
          <div className="flex items-start">
            <Phone className="h-6 w-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-red-900 mb-2">En cas de danger immédiat :</h3>
              <div className="space-y-1 text-red-800">
                <p>• <strong>Police :</strong> 110 / 111 / 170</p>
                <p>• <strong>Pompiers :</strong> 180</p>
                <p>• <strong>Gendarmerie :</strong> 111</p>
                <p>• <strong>Urgences médicales :</strong> Hôpital le plus proche</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type d'incident <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="violence_physique">Violence physique en cours</option>
                <option value="harcelement">Harcèlement grave</option>
                <option value="menace">Menace immédiate</option>
                <option value="arme">Présence d'arme</option>
                <option value="agression_sexuelle">Agression sexuelle</option>
                <option value="autre_urgent">Autre situation urgente</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Niveau d'urgence <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.dangerLevel}
                onChange={(e) => setFormData({ ...formData, dangerLevel: e.target.value })}
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="tres_urgent">🔴 Très urgent - Danger immédiat</option>
                <option value="urgent">🟠 Urgent - Intervention rapide nécessaire</option>
                <option value="important">🟡 Important - À traiter rapidement</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description de la situation <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows="6"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Décrivez ce qui se passe maintenant..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lieu exact <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500"
                  placeholder="Salle, bâtiment, étage..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date et heure <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Témoins présents
              </label>
              <input
                type="text"
                value={formData.witnesses}
                onChange={(e) => setFormData({ ...formData, witnesses: e.target.value })}
                className="w-full px-4 py-3 border-2 border-red-300 rounded-lg focus:ring-2 focus:ring-red-500"
                placeholder="Nombre de témoins, description..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preuves (photos, vidéos, documents)
              </label>
              <div className="border-2 border-dashed border-red-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 text-red-400 mx-auto mb-3" />
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload-urgent"
                />
                <label
                  htmlFor="file-upload-urgent"
                  className="cursor-pointer text-red-600 hover:text-red-700 font-medium"
                >
                  Cliquez pour ajouter des fichiers
                </label>
                {files.length > 0 && (
                  <p className="mt-2 text-sm text-gray-600">
                    {files.length} fichier(s) sélectionné(s)
                  </p>
                )}
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="text-sm text-yellow-800">
                <strong>Important :</strong> Ce signalement sera traité en PRIORITÉ ABSOLUE. 
                Les autorités compétentes seront alertées immédiatement.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-4 rounded-lg text-lg font-bold hover:bg-red-700 disabled:bg-gray-400 transition flex items-center justify-center"
            >
              {loading ? (
                'Envoi en cours...'
              ) : (
                <>
                  <AlertTriangle className="h-6 w-6 mr-2" />
                  ENVOYER LE SIGNALEMENT URGENT
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ReportUrgent;
