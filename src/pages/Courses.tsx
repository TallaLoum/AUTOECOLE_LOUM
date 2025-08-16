import React, { useState } from 'react';
import { Play, BookOpen, Car, Truck, Clock, Star } from 'lucide-react';

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState('A');

  const categories = [
    { id: 'A', name: 'Catégorie A', icon: Car, description: 'Véhicules légers' },
    { id: 'B', name: 'Catégorie B', icon: Car, description: 'Voitures particulières' },
    { id: 'C', name: 'Catégorie C', icon: Truck, description: 'Poids lourds' },
    { id: 'D', name: 'Catégorie D', icon: Truck, description: 'Transport en commun' },
  ];

  const videos = {
    A: [
      { id: 1, title: 'Introduction au Code de la Route', duration: '15 min', completed: true },
      { id: 2, title: 'Signalisation Routière', duration: '20 min', completed: true },
      { id: 3, title: 'Priorités et Intersections', duration: '18 min', completed: false },
      { id: 4, title: 'Stationnement et Arrêt', duration: '12 min', completed: false },
      { id: 5, title: 'Conduite en Agglomération', duration: '25 min', completed: false },
      { id: 6, title: 'Sécurité Routière', duration: '22 min', completed: false },
    ],
    B: [
      { id: 7, title: 'Conduite en Ville', duration: '25 min', completed: false },
      { id: 8, title: 'Conduite sur Autoroute', duration: '30 min', completed: false },
      { id: 9, title: 'Manœuvres de Base', duration: '22 min', completed: false },
      { id: 10, title: 'Conduite de Nuit', duration: '20 min', completed: false },
      { id: 11, title: 'Conduite par Temps de Pluie', duration: '18 min', completed: false },
      { id: 12, title: 'Éco-conduite', duration: '16 min', completed: false },
    ],
    C: [
      { id: 13, title: 'Conduite Poids Lourds', duration: '35 min', completed: false },
      { id: 14, title: 'Arrimage et Sécurité', duration: '28 min', completed: false },
      { id: 15, title: 'Réglementation Transport', duration: '25 min', completed: false },
      { id: 16, title: 'Contrôles Techniques', duration: '20 min', completed: false },
    ],
    D: [
      { id: 17, title: 'Transport de Passagers', duration: '30 min', completed: false },
      { id: 18, title: 'Sécurité Passagers', duration: '25 min', completed: false },
      { id: 19, title: 'Réglementation Transport Public', duration: '28 min', completed: false },
      { id: 20, title: 'Gestion des Situations d\'Urgence', duration: '22 min', completed: false },
    ],
  };

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Cours de Conduite en Ligne
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Accédez à notre bibliothèque complète de vidéos d'apprentissage pour toutes les catégories de permis
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-600'
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Info */}
        <div className="bg-white rounded-2xl p-8 mb-12 shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Formation {categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600 mb-6">
              {categories.find(c => c.id === selectedCategory)?.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Play className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Vidéos HD</h3>
                <p className="text-gray-600 text-sm">Contenu haute qualité</p>
              </div>
              <div className="text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Support PDF</h3>
                <p className="text-gray-600 text-sm">Documents téléchargeables</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Suivi Progrès</h3>
                <p className="text-gray-600 text-sm">Progression personnalisée</p>
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {videos[selectedCategory as keyof typeof videos].map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-green-100 to-yellow-100 p-8 flex items-center justify-center">
                <Play className="h-16 w-16 text-green-600 group-hover:scale-110 transition-transform duration-200" />
                {video.completed && (
                  <div className="absolute top-4 right-4">
                    <Star className="h-6 w-6 text-yellow-500 fill-current" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <span className="text-white font-semibold">Regarder</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{video.title}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{video.duration}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    video.completed 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {video.completed ? 'Terminé' : 'À voir'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Prêt à Commencer Votre Formation ?</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Inscrivez-vous dès maintenant et accédez à tous nos cours vidéo, 
            supports pédagogiques et bénéficiez d'un suivi personnalisé.
          </p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
            S'inscrire Maintenant
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;