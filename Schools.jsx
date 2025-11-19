import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, School, MapPin, Search } from 'lucide-react';
import axios from 'axios';

function Schools() {
  const [schools, setSchools] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await axios.get('/api/schools');
      setSchools(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des écoles');
    } finally {
      setLoading(false);
    }
  };

  const filteredSchools = schools.filter(school =>
    school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    school.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center mb-6">
            <Shield className="h-10 w-10 text-blue-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">SpeakFree</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Annuaire des Écoles</h1>
          <p className="text-gray-600">Écoles partenaires utilisant SpeakFree</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une école..."
              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Chargement...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchools.length === 0 ? (
              <div className="col-span-2 text-center py-12 bg-white rounded-lg shadow">
                <School className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">Aucune école trouvée</p>
              </div>
            ) : (
              filteredSchools.map((school) => (
                <div key={school.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex items-start">
                    <div className="bg-blue-100 rounded-lg p-3 mr-4">
                      <School className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{school.name}</h3>
                      {school.address && (
                        <p className="text-sm text-gray-600 flex items-center mb-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          {school.address}
                        </p>
                      )}
                      {school.city && (
                        <p className="text-sm text-gray-600">{school.city}</p>
                      )}
                      {school.contact_email && (
                        <p className="text-sm text-blue-600 mt-2">{school.contact_email}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6 text-center">
          <School className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Votre école n'est pas dans la liste ?</h3>
          <p className="text-gray-600 mb-4">Inscrivez votre établissement dès maintenant</p>
          <Link
            to="/register-school"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Inscrire mon école
          </Link>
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

export default Schools;
