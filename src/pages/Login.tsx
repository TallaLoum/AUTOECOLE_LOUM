import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle, Car, Users, Trophy, CheckCircle } from 'lucide-react';
import { signIn } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const { data, error } = await signIn(formData.email, formData.password);
      
      if (error || !data) {
        setError('Email ou mot de passe incorrect');
        return;
      }

      login(data);
      navigate('/dashboard');
    } catch (err) {
      setError('Erreur de connexion. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-yellow-400 to-red-400 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Section Gauche - Présentation de l'Auto-École */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="bg-green-600 p-3 rounded-xl">
                  <Car className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">AutoÉcole Pro</h1>
                  <p className="text-lg text-green-600 font-medium">Sénégal 🇸🇳</p>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Votre Permis de Conduire au Sénégal
              </h2>
              <p className="text-gray-600 mb-8">
                Formation complète, instructeurs expérimentés, et taux de réussite élevé. 
                Rejoignez des milliers d'élèves qui nous font confiance !
              </p>
            </div>

            {/* Statistiques */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center bg-green-50 p-4 rounded-xl border-2 border-green-200">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">95%</p>
                <p className="text-sm text-gray-600">Taux de Réussite</p>
              </div>
              
              <div className="text-center bg-yellow-50 p-4 rounded-xl border-2 border-yellow-200">
                <Users className="h-12 w-12 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">2000+</p>
                <p className="text-sm text-gray-600">Élèves Formés</p>
              </div>
              
              <div className="text-center bg-red-50 p-4 rounded-xl border-2 border-red-200">
                <Trophy className="h-12 w-12 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-900">15 ans</p>
                <p className="text-sm text-gray-600">d'Expérience</p>
              </div>
            </div>

            {/* Tarifs Rapides */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">Nos Tarifs</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie A:</span>
                  <span className="font-bold text-green-600">75,000 FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie B:</span>
                  <span className="font-bold text-green-600">120,000 FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie C:</span>
                  <span className="font-bold text-green-600">200,000 FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie D:</span>
                  <span className="font-bold text-green-600">250,000 FCFA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Droite - Formulaire de Connexion */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Connexion Élève
              </h2>
              <p className="text-gray-600">
                Accédez à votre espace personnel de formation
              </p>
            </div>

            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <span className="text-red-700">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="inline h-4 w-4 mr-2" />
                  Adresse Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Lock className="inline h-4 w-4 mr-2" />
                  Mot de Passe
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre mot de passe"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-lg shadow-lg"
              >
                <LogIn className="h-5 w-5" />
                <span>{isLoading ? 'Connexion...' : 'Se Connecter'}</span>
              </button>
            </form>

            <div className="mt-8 space-y-4">
              <div className="text-center">
                <p className="text-gray-600">
                  Pas encore inscrit ?{' '}
                  <Link to="/inscription" className="text-green-600 hover:text-green-700 font-semibold">
                    S'inscrire maintenant
                  </Link>
                </p>
              </div>
              
              <div className="text-center">
                <Link 
                  to="/accueil"
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  🏠 Visiter le site web
                </Link>
              </div>
            </div>

            {/* Informations de Contact */}
            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600 mb-2">Besoin d'aide ?</p>
              <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm">
                <span className="text-green-600 font-medium">📞 +221 33 XXX XX XX</span>
                <span className="text-green-600 font-medium">✉️ contact@autoecolepro.sn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;