import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, School, MessageCircle } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">SpeakFree</span>
            </div>
            <div className="flex space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                Connexion
              </Link>
              <Link to="/register" className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium">
                Inscription
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
            Plateforme de Signalement <span className="text-blue-600">Anonyme</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            SpeakFree permet aux élèves de signaler anonymement le harcèlement, 
            la violence et tout comportement inapproprié dans leur école.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/report" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 shadow-lg transition"
            >
              Faire un Signalement
            </Link>
            <Link 
              to="/report-urgent" 
              className="bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 shadow-lg transition animate-pulse"
            >
              🚨 Signalement URGENT
            </Link>
            <Link 
              to="/track-report" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 shadow-lg border-2 border-blue-600 transition"
            >
              Suivre un Signalement
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link to="/report" className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
            <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">100% Anonyme</h3>
            <p className="text-gray-600">
              Votre identité reste totalement confidentielle. Signalez en toute sécurité.
            </p>
          </Link>
          <Link to="/chat-ia" className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
            <MessageCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Assistant IA Haniel</h3>
            <p className="text-gray-600">
              Un assistant virtuel disponible 24/7 pour vous écouter et vous conseiller.
            </p>
          </Link>
          <Link to="/track-report" className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition">
            <MessageCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Suivi de Signalement</h3>
            <p className="text-gray-600">
              Suivez l'évolution de votre signalement avec votre code de suivi unique.
            </p>
          </Link>
        </div>

        {/* Schools Section */}
        <div className="mt-16 bg-white p-8 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <School className="h-10 w-10 text-blue-600 mb-4" />
              <h2 className="text-2xl font-bold mb-2">Vous êtes une école ?</h2>
              <p className="text-gray-600">
                Inscrivez votre établissement pour protéger vos élèves.
              </p>
            </div>
            <Link 
              to="/register-school" 
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Inscrire mon École
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2025 SpeakFree. Tous droits réservés.</p>
          <p className="text-sm text-gray-400 mt-1">Créé par <strong>Haniel DJEBLE</strong> - Étudiant en Informatique</p>
          <div className="mt-4 space-x-4">
            <Link to="/about" className="text-gray-300 hover:text-white">À Propos</Link>
            <span className="text-gray-500">|</span>
            <Link to="/guide" className="text-gray-300 hover:text-white">Guide</Link>
            <span className="text-gray-500">|</span>
            <Link to="/terms" className="text-gray-300 hover:text-white">Conditions</Link>
            <span className="text-gray-500">|</span>
            <Link to="/schools" className="text-gray-300 hover:text-white">Écoles</Link>
            <span className="text-gray-500">|</span>
            <Link to="/chat-ia" className="text-gray-300 hover:text-white">Chat IA</Link>
            <span className="text-gray-500">|</span>
            <Link to="/admin" className="text-gray-300 hover:text-white">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
