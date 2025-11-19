import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, BookOpen, AlertCircle, MessageCircle, Search, CheckCircle } from 'lucide-react';

function Guide() {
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
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="flex items-center mb-6">
            <BookOpen className="h-10 w-10 text-blue-600 mr-4" />
            <h1 className="text-4xl font-bold text-gray-900">Guide d'Utilisation</h1>
          </div>

          <p className="text-lg text-gray-600 mb-8">
            Bienvenue sur SpeakFree ! Ce guide vous accompagne pas à pas pour utiliser la plateforme 
            de signalement anonyme en toute sécurité.
          </p>

          <div className="space-y-8">
            {/* Section 1 */}
            <section className="border-l-4 border-blue-600 pl-6">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-8 w-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">1. Faire un Signalement</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Étape 1 : Accéder au formulaire</h3>
                  <p className="text-gray-700">
                    Cliquez sur le bouton <strong>"Faire un Signalement"</strong> depuis la page d'accueil 
                    ou rendez-vous directement sur <code className="bg-gray-200 px-2 py-1 rounded">/report</code>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Étape 2 : Choisir le type de signalement</h3>
                  <p className="text-gray-700 mb-2">Sélectionnez parmi :</p>
                  <ul className="list-disc list-inside ml-4 text-gray-700 space-y-1">
                    <li><strong>Harcèlement</strong> - Brimades répétées, moqueries</li>
                    <li><strong>Violence physique</strong> - Coups, agressions</li>
                    <li><strong>Cyberharcèlement</strong> - Harcèlement en ligne</li>
                    <li><strong>Discrimination</strong> - Traitement injuste basé sur l'origine, genre, etc.</li>
                    <li><strong>Autre</strong> - Tout autre comportement inapproprié</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Étape 3 : Décrire la situation</h3>
                  <p className="text-gray-700">
                    Soyez aussi précis que possible :
                  </p>
                  <ul className="list-disc list-inside ml-4 text-gray-700 space-y-1 mt-2">
                    <li>Quoi : Que s'est-il passé ?</li>
                    <li>Quand : Date et heure approximatives</li>
                    <li>Où : Lieu de l'incident (cour, classe, toilettes, etc.)</li>
                    <li>Qui : Nombre de personnes impliquées (sans donner de noms si vous préférez)</li>
                    <li>Témoins : Y avait-il des témoins ?</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Étape 4 : Ajouter des preuves (optionnel)</h3>
                  <p className="text-gray-700">
                    Vous pouvez joindre des captures d'écran, photos, vidéos ou documents PDF qui 
                    appuient votre signalement. Ces fichiers sont stockés de manière sécurisée.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Étape 5 : Marquer comme urgent (si nécessaire)</h3>
                  <p className="text-gray-700">
                    Cochez la case <strong>"Situation urgente"</strong> si l'incident nécessite une 
                    intervention immédiate (danger imminent, violence en cours).
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h3 className="font-bold text-lg mb-2 text-green-800">✅ Validation</h3>
                  <p className="text-green-800">
                    Une fois le formulaire soumis, vous recevrez un <strong>code de suivi unique</strong> 
                    (exemple : RPT-ABC123). <span className="font-bold">Conservez ce code précieusement !</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section className="border-l-4 border-green-600 pl-6">
              <div className="flex items-center mb-4">
                <Search className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">2. Suivre votre Signalement</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Accéder au suivi</h3>
                  <p className="text-gray-700">
                    Allez sur <code className="bg-gray-200 px-2 py-1 rounded">/track-report</code> ou 
                    cliquez sur <strong>"Suivre un Signalement"</strong> depuis l'accueil.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Entrer votre code</h3>
                  <p className="text-gray-700 mb-2">
                    Tapez votre code de suivi (exemple : RPT-ABC123) dans la barre de recherche.
                  </p>
                  <p className="text-gray-700">
                    Vous verrez alors :
                  </p>
                  <ul className="list-disc list-inside ml-4 text-gray-700 space-y-1 mt-2">
                    <li>Le statut actuel (Nouveau / En cours / Résolu)</li>
                    <li>La date de création</li>
                    <li>Les détails de votre signalement</li>
                    <li>La réponse de l'administration (si disponible)</li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-lg mb-2 text-blue-800">💡 Statuts expliqués</h3>
                  <ul className="space-y-2 text-blue-800">
                    <li><strong className="text-blue-600">🔵 Nouveau :</strong> Signalement reçu, en attente de traitement</li>
                    <li><strong className="text-yellow-600">🟡 En cours :</strong> L'équipe travaille sur votre cas</li>
                    <li><strong className="text-green-600">🟢 Résolu :</strong> Actions prises, situation traitée</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="border-l-4 border-purple-600 pl-6">
              <div className="flex items-center mb-4">
                <MessageCircle className="h-8 w-8 text-purple-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">3. Utiliser l'Assistant IA Haniel</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Qu'est-ce que Haniel ?</h3>
                  <p className="text-gray-700">
                    Haniel est un assistant virtuel intelligent disponible 24/7 pour vous écouter, 
                    vous conseiller et vous orienter. Il peut vous aider à :
                  </p>
                  <ul className="list-disc list-inside ml-4 text-gray-700 space-y-1 mt-2">
                    <li>Comprendre si vous êtes victime de harcèlement</li>
                    <li>Obtenir des conseils sur comment réagir</li>
                    <li>Être écouté dans un espace confidentiel</li>
                    <li>Vous orienter vers les bonnes ressources</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-2">Comment discuter avec Haniel ?</h3>
                  <ol className="list-decimal list-inside ml-4 text-gray-700 space-y-2">
                    <li>Rendez-vous sur <code className="bg-gray-200 px-2 py-1 rounded">/chat-ia</code></li>
                    <li>Tapez votre message dans la zone de texte en bas</li>
                    <li>Appuyez sur Entrée ou cliquez sur le bouton d'envoi</li>
                    <li>Haniel vous répond en quelques secondes</li>
                    <li>Continuez la conversation autant que nécessaire</li>
                  </ol>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <p className="text-purple-800">
                    <strong>Note importante :</strong> Haniel est un assistant virtuel. En cas d'urgence 
                    immédiate ou de danger, contactez les autorités compétentes (Police: 110/111/170, Pompiers: 180).
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section className="border-l-4 border-yellow-600 pl-6">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-8 w-8 text-yellow-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">4. Conseils Importants</h2>
              </div>
              
              <div className="space-y-3">
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <h3 className="font-bold text-yellow-900 mb-2">🔒 Votre anonymat est garanti</h3>
                  <p className="text-yellow-800">
                    Aucune information personnelle n'est collectée. Même les administrateurs ne peuvent 
                    pas identifier qui a fait un signalement.
                  </p>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h3 className="font-bold text-red-900 mb-2">⚠️ Ne faites pas de faux signalements</h3>
                  <p className="text-red-800">
                    Les fausses déclarations peuvent avoir des conséquences graves et nuisent à ceux 
                    qui ont vraiment besoin d'aide.
                  </p>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h3 className="font-bold text-green-900 mb-2">💚 Vous n'êtes pas seul(e)</h3>
                  <p className="text-green-800">
                    Des adultes bienveillants vont lire votre signalement et prendre des mesures pour 
                    vous protéger et améliorer la situation.
                  </p>
                </div>
              </div>
            </section>

            {/* Section Contact */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Besoin d'aide supplémentaire ?</h2>
              <p className="mb-4">
                Si vous avez des questions sur l'utilisation de SpeakFree, n'hésitez pas à :
              </p>
              <ul className="space-y-2">
                <li>✉️ Contacter l'équipe : <strong>contact@speakfree.com</strong></li>
                <li>💬 Discuter avec Haniel, notre assistant IA</li>
                <li>📞 Parler à un adulte de confiance dans votre école</li>
              </ul>
              <div className="mt-4 pt-4 border-t border-blue-400">
                <p className="text-sm">
                  <strong>Développé par :</strong> Haniel DJEBLE - Étudiant en Informatique<br />
                  <strong>Email :</strong> hanieljean42@gmail.com
                </p>
              </div>
            </section>
          </div>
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

export default Guide;
