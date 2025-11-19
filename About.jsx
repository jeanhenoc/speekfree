import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Heart, Users, Lock, Zap } from 'lucide-react';

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">SpeakFree</span>
            </Link>
            <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
              Accueil
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">À Propos de SpeakFree</h1>
          <p className="text-xl text-gray-600">
            Une plateforme de signalement anonyme pour un environnement scolaire plus sûr
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h2>
          <p className="text-gray-700 mb-4">
            SpeakFree est née d'une conviction simple : chaque élève mérite de se sentir en sécurité
            dans son environnement scolaire. Notre plateforme permet aux élèves de signaler anonymement
            tout comportement inapproprié, harcèlement ou violence, sans crainte de représailles.
          </p>
          <p className="text-gray-700">
            Nous croyons qu'en donnant la parole aux victimes tout en protégeant leur identité, nous
            pouvons créer des écoles plus sûres et plus bienveillantes pour tous.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="bg-blue-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">100% Anonyme</h3>
            <p className="text-gray-600">
              Votre identité reste totalement confidentielle. Aucune donnée personnelle n'est collectée.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="bg-green-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Sécurisé</h3>
            <p className="text-gray-600">
              Toutes les communications sont chiffrées et stockées de manière sécurisée.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="bg-purple-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Réponse Rapide</h3>
            <p className="text-gray-600">
              Les administrateurs sont notifiés immédiatement et peuvent agir rapidement.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="bg-yellow-100 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-yellow-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Support IA</h3>
            <p className="text-gray-600">
              Un assistant virtuel disponible 24/7 pour écouter et conseiller.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="font-semibold mb-1">Signalez anonymement</h4>
                <p className="text-gray-600">
                  Décrivez la situation sans fournir d'informations personnelles. Vous recevez un code de suivi.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="font-semibold mb-1">L'administration traite votre signalement</h4>
                <p className="text-gray-600">
                  Les responsables de l'école examinent et traitent chaque signalement avec sérieux.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="font-semibold mb-1">Suivez l'évolution</h4>
                <p className="text-gray-600">
                  Utilisez votre code de suivi pour voir les actions entreprises et recevoir des réponses.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-xl p-8 text-white text-center">
          <Users className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Rejoignez le mouvement</h2>
          <p className="text-blue-100 mb-6">
            Ensemble, créons des environnements scolaires plus sûrs et bienveillants pour tous les élèves.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/report"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Faire un signalement
            </Link>
            <Link
              to="/register-school"
              className="bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900"
            >
              Inscrire mon école
            </Link>
          </div>
        </div>

        {/* Section Créateur */}
        <div className="bg-white rounded-lg shadow-xl p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Qui suis-je ?</h2>
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                HD
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Haniel DJEBLE</h3>
              <p className="text-lg text-blue-600 font-semibold mb-4">Étudiant en Informatique</p>
              <p className="text-gray-700 mb-4">
                Bonjour ! Je m'appelle Haniel DJEBLE, étudiant passionné par le développement web et 
                les technologies de l'information. J'ai créé SpeakFree parce que je crois fermement que 
                chaque élève mérite un environnement scolaire sûr et bienveillant.
              </p>
              <p className="text-gray-700 mb-4">
                Cette plateforme est née de ma volonté d'apporter une solution concrète au problème du 
                harcèlement scolaire. En tant que développeur Full-Stack, j'ai mis toutes mes compétences 
                au service de cette cause qui me tient à cœur.
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Ma Spécialisation :</strong> Développement Full-Stack (React.js, Node.js, Express)</p>
                <p><strong>Me Contacter :</strong> <a href="mailto:hanieljean42@gmail.com" className="text-blue-600 hover:underline">hanieljean42@gmail.com</a></p>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                <p className="text-sm text-blue-800 italic">
                  "J'ai développé SpeakFree avec la conviction que la technologie peut être un outil puissant 
                  pour protéger et soutenir les jeunes. Mon objectif est simple : donner une voix à ceux qui 
                  en ont besoin, tout en garantissant leur anonymat et leur sécurité."
                </p>
                <p className="text-xs text-blue-700 mt-2 font-semibold">— Haniel DJEBLE</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technologies utilisées */}
        <div className="bg-white rounded-lg shadow-xl p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technologies Utilisées</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">React.js</p>
              <p className="text-sm text-gray-600">Frontend</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">Node.js</p>
              <p className="text-sm text-gray-600">Backend</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">Express.js</p>
              <p className="text-sm text-gray-600">API REST</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">SQLite</p>
              <p className="text-sm text-gray-600">Base de données</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">TailwindCSS</p>
              <p className="text-sm text-gray-600">Styling</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">JWT</p>
              <p className="text-sm text-gray-600">Authentification</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">Axios</p>
              <p className="text-sm text-gray-600">HTTP Client</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="font-bold text-gray-900">React Router</p>
              <p className="text-sm text-gray-600">Navigation</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900">
            ← Retour à l'accueil
          </Link>
        </div>
      </div>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p>&copy; 2025 SpeakFree. Tous droits réservés.</p>
          <p className="text-sm text-gray-400 mt-2">Créé par <strong>Haniel DJEBLE</strong> - Étudiant en Informatique</p>
          <div className="mt-4 space-x-4">
            <Link to="/terms" className="text-gray-300 hover:text-white">Conditions d'utilisation</Link>
            <span className="text-gray-500">|</span>
            <Link to="/guide" className="text-gray-300 hover:text-white">Guide d'utilisation</Link>
            <span className="text-gray-500">|</span>
            <a href="mailto:hanieljean42@gmail.com" className="text-gray-300 hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default About;
