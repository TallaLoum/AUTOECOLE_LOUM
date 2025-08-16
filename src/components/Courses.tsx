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
    ],
    B: [
      { id: 5, title: 'Conduite en Ville', duration: '25 min', completed: false },
      { id: 6, title: 'Conduite sur Autoroute', duration: '30 min', completed: false },
      { id: 7, title: 'Manœuvres de Base', duration: '22 min', completed: false },
      { id: 8, title: 'Conduite de Nuit', duration: '20 min', completed: false },
    ],
    C: [
      { id: 9, title: 'Conduite Poids Lourds', duration: '35 min', completed: false },
      { id: 10, title: 'Arrimage et Sécurité', duration: '28 min', completed: false },
      { id: 11, title: 'Réglementation Transport', duration: '25 min', completed: false },
    ],
    D: [
      { id: 12, title: 'Transport de Passagers', duration: '30 min', completed: false },
      { id: 13, title: 'Sécurité Passagers', duration: '25 min', completed: false },
      { id: 14, title: 'Réglementation Transport Public', duration: '28 min', completed: false },
    ],
  };

  return (
    <section id="cours" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Cours de Conduite en Ligne
          </h2>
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

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos[selectedCategory as keyof typeof videos].map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative bg-gradient-to-br from-green-100 to-yellow-100 p-8 flex items-center justify-center">
                <Play className="h-16 w-16 text-green-600 group-hover:scale-110 transition-transform duration-200" />
                {video.completed && (
                  <div className="absolute top-4 right-4">
                    <Star className="h-6 w-6 text-yellow-500 fill-current" />
                  </div>
                )}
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

        <div className="text-center mt-12">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
            Accéder à Tous les Cours
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;