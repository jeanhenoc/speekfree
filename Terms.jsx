import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileText } from 'lucide-react';

function Terms() {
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
            <FileText className="h-10 w-10 text-blue-600 mr-4" />
            <h1 className="text-4xl font-bold text-gray-900">Conditions d'Utilisation</h1>
          </div>

          <div className="prose max-w-none space-y-6 text-gray-700">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptation des Conditions</h2>
              <p>
                En accédant et en utilisant la plateforme SpeakFree, vous acceptez d'être lié par ces 
                conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser 
                notre service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description du Service</h2>
              <p>
                SpeakFree est une plateforme de signalement anonyme destinée aux établissements scolaires. 
                Elle permet aux élèves de signaler des incidents de harcèlement, violence, discrimination 
                ou tout autre comportement inapproprié de manière totalement anonyme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Anonymat et Confidentialité</h2>
              <p className="mb-2">
                <strong>3.1 Protection de l'Identité</strong><br />
                SpeakFree garantit l'anonymat complet des utilisateurs qui effectuent des signalements. 
                Aucune donnée personnelle identifiable n'est collectée lors du processus de signalement.
              </p>
              <p className="mb-2">
                <strong>3.2 Code de Suivi</strong><br />
                Un code de suivi unique est généré pour chaque signalement, permettant de suivre son 
                évolution sans révéler l'identité de la personne qui a effectué le signalement.
              </p>
              <p>
                <strong>3.3 Exceptions</strong><br />
                L'anonymat peut être levé uniquement dans les cas suivants, et uniquement sur décision 
                judiciaire : menace imminente pour la vie d'autrui, fausse déclaration avérée, ou 
                demande légale des autorités compétentes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Utilisation Appropriée</h2>
              <p className="mb-2">
                <strong>4.1 Interdictions</strong><br />
                Il est strictement interdit de :
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Faire de fausses déclarations intentionnelles</li>
                <li>Utiliser la plateforme à des fins de diffamation</li>
                <li>Harceler ou intimider d'autres personnes via la plateforme</li>
                <li>Tenter de contourner les mesures de sécurité</li>
                <li>Utiliser la plateforme pour des activités illégales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Responsabilités des Utilisateurs</h2>
              <p>
                Les utilisateurs s'engagent à fournir des informations véridiques et exactes dans leurs 
                signalements. Les faux signalements peuvent entraîner des conséquences disciplinaires 
                et/ou légales.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Traitement des Signalements</h2>
              <p className="mb-2">
                <strong>6.1 Délai de Traitement</strong><br />
                Les établissements s'engagent à traiter chaque signalement dans un délai raisonnable, 
                généralement sous 48-72 heures pour les cas urgents.
              </p>
              <p>
                <strong>6.2 Suivi</strong><br />
                Les utilisateurs peuvent suivre l'évolution de leur signalement via leur code de suivi. 
                Des mises à jour sont fournies à chaque étape du traitement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Protection des Données</h2>
              <p>
                Conformément à la loi ivoirienne n°2013-450 du 19 juin 2013 relative à la protection des données 
                à caractère personnel et aux normes internationales, SpeakFree s'engage à :
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Ne collecter que les données strictement nécessaires</li>
                <li>Chiffrer toutes les communications</li>
                <li>Stocker les données de manière sécurisée</li>
                <li>Ne jamais vendre ou partager les données avec des tiers</li>
                <li>Supprimer les données après la période de rétention légale</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Limitations de Responsabilité</h2>
              <p>
                SpeakFree fournit une plateforme de signalement mais ne peut garantir la résolution de 
                chaque situation. La responsabilité du traitement des signalements incombe aux 
                établissements scolaires utilisant la plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Modifications des Conditions</h2>
              <p>
                SpeakFree se réserve le droit de modifier ces conditions d'utilisation à tout moment. 
                Les utilisateurs seront informés des changements importants via la plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact</h2>
              <p>
                Pour toute question concernant ces conditions d'utilisation, veuillez contacter :<br />
                <strong>Email :</strong> contact@speakfree.com<br />
                <strong>Développeur :</strong> Haniel DJEBLE - Étudiant en Informatique
              </p>
            </section>

            <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-600">
              <p className="text-sm text-blue-900">
                <strong>Dernière mise à jour :</strong> Novembre 2025
              </p>
            </div>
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

export default Terms;
