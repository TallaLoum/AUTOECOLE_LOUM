import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  Users,
  Trophy,
  Play,
  BookOpen,
  Car,
  Truck,
  Clock,
  Star,
  Award,
  Phone,
  Mail,
} from "lucide-react";

const Home = () => {
  return (
    <div className="animate-fadeInUp">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-yellow-500/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                🇸🇳 Auto-École Agréée par l'État du Sénégal
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Obtenez Votre Permis de
              <span className="text-green-600 block">Conduire au Sénégal</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Formation complète, instructeurs expérimentés, et taux de réussite
              élevé. Rejoignez des milliers d'élèves qui nous font confiance
              pour leur formation de conduite.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/inscription"
                className="btn-primary text-lg px-8 py-4 shadow-lg"
              >
                🚗 Commencer Maintenant
              </Link>
              <Link to="/tarifs" className="btn-secondary text-lg px-8 py-4">
                💰 Voir les Tarifs
              </Link>
            </div>

            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="card text-center hover:scale-105 transition-transform">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <div>
                  <p className="text-4xl font-bold text-gray-900 mb-2">95%</p>
                  <p className="text-gray-600 font-medium">Taux de Réussite</p>
                </div>
              </div>
              <div className="card text-center hover:scale-105 transition-transform">
                <Users className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                <div>
                  <p className="text-4xl font-bold text-gray-900 mb-2">2000+</p>
                  <p className="text-gray-600 font-medium">Élèves Formés</p>
                </div>
              </div>
              <div className="card text-center hover:scale-105 transition-transform">
                <Trophy className="h-16 w-16 text-red-500 mx-auto mb-4" />
                <div>
                  <p className="text-4xl font-bold text-gray-900 mb-2">
                    15 ans
                  </p>
                  <p className="text-gray-600 font-medium">d'Expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi Choisir AutoÉcole Pro ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une formation complète et moderne adaptée aux réalités du Sénégal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 hover:border-green-400">
              <Play className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Cours Vidéo HD
              </h3>
              <p className="text-gray-600">
                Bibliothèque complète de vidéos d'apprentissage en haute qualité
              </p>
            </div>
            <div className="card text-center bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-200 hover:border-yellow-400">
              <BookOpen className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Code de la Route
              </h3>
              <p className="text-gray-600">
                Formation théorique complète et actualisée selon les normes
                sénégalaises
              </p>
            </div>
            <div className="card text-center bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 hover:border-blue-400">
              <Car className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Conduite Pratique
              </h3>
              <p className="text-gray-600">
                Heures de conduite avec instructeurs expérimentés et véhicules
                modernes
              </p>
            </div>
            <div className="card text-center bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 hover:border-red-400">
              <Award className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Certification
              </h3>
              <p className="text-gray-600">
                Auto-école agréée par l'État avec 95% de taux de réussite
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-gray-50/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Tarifs Compétitifs
            </h2>
            <p className="text-xl text-gray-600">
              Des formations complètes et abordables pour tous les budgets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center hover:scale-105 transition-all">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">A</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Catégorie A
              </h3>
              <p className="text-4xl font-bold text-green-600 mb-2">
                100,000 <span className="text-lg">FCFA</span>
              </p>
              <p className="text-gray-600 mb-4">Motocyclettes</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 20h théorie</li>
                <li>• 15h pratique</li>
                <li>• Examen blanc</li>
              </ul>
            </div>

            <div className="card text-center ring-4 ring-green-500 hover:scale-105 transition-all relative">
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Populaire
              </span>
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-green-600">B</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Catégorie B
              </h3>
              <p className="text-4xl font-bold text-green-600 mb-2">
                120,000 <span className="text-lg">FCFA</span>
              </p>
              <p className="text-gray-600 mb-4">Voitures</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 30h théorie</li>
                <li>• 25h pratique</li>
                <li>• 3 examens blancs</li>
              </ul>
            </div>

            <div className="card text-center hover:scale-105 transition-all">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-orange-600">C</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Catégorie C
              </h3>
              <p className="text-4xl font-bold text-green-600 mb-2">
                150,000 <span className="text-lg">FCFA</span>
              </p>
              <p className="text-gray-600 mb-4">Poids lourds</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 40h théorie</li>
                <li>• 35h pratique</li>
                <li>• Formation sécurité</li>
              </ul>
            </div>

            <div className="card text-center hover:scale-105 transition-all">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-purple-600">D</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Catégorie D
              </h3>
              <p className="text-4xl font-bold text-green-600 mb-2">
                150,000 <span className="text-lg">FCFA</span>
              </p>
              <p className="text-gray-600 mb-4">Transport public</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 45h théorie</li>
                <li>• 40h pratique</li>
                <li>• Formation passagers</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/tarifs" className="btn-primary text-lg px-8 py-4">
              Voir Tous les Détails
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à Commencer Votre Formation ?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Inscrivez-vous dès maintenant et bénéficiez d'un accompagnement
            personnalisé pour obtenir votre permis de conduire rapidement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              to="/inscription"
              className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 text-lg"
            >
              📝 S'inscrire Maintenant
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-all duration-200 text-lg"
            >
              📞 Nous Contacter
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-green-100">
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>+221 33 XXX XX XX</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>contact@autoecolepro.sn</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
