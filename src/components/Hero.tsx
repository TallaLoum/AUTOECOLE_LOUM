import React from 'react';
import { CheckCircle, Users, Trophy } from 'lucide-react';

const Hero = () => {
  return (
    <section id="accueil" className="bg-gradient-to-br from-green-50 to-yellow-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Obtenez Votre Permis de
            <span className="text-green-600 block">Conduire au Sénégal</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Formation complète, instructeurs expérimentés, et taux de réussite élevé. 
            Rejoignez des milliers d'élèves qui nous font confiance pour leur formation de conduite.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 transform hover:scale-105">
              Commencer Maintenant
            </button>
            <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all duration-200">
              Voir les Cours
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex items-center justify-center space-x-3">
              <CheckCircle className="h-12 w-12 text-green-600" />
              <div className="text-left">
                <p className="text-2xl font-bold text-gray-900">95%</p>
                <p className="text-gray-600">Taux de Réussite</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Users className="h-12 w-12 text-yellow-500" />
              <div className="text-left">
                <p className="text-2xl font-bold text-gray-900">2000+</p>
                <p className="text-gray-600">Élèves Formés</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Trophy className="h-12 w-12 text-red-500" />
              <div className="text-left">
                <p className="text-2xl font-bold text-gray-900">15 ans</p>
                <p className="text-gray-600">d'Expérience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;