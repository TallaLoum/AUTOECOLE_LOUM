import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Aminata Diallo',
      category: 'Catégorie B',
      rating: 5,
      comment: 'Excellente auto-école ! Les instructeurs sont très patients et professionnels. J\'ai obtenu mon permis du premier coup grâce à leur formation de qualité.',
      location: 'Dakar'
    },
    {
      id: 2,
      name: 'Mamadou Fall',
      category: 'Catégorie C',
      rating: 5,
      comment: 'Formation très complète pour le permis poids lourd. Les cours théoriques et pratiques sont bien structurés. Je recommande vivement !',
      location: 'Pikine'
    },
    {
      id: 3,
      name: 'Fatou Seck',
      category: 'Catégorie B',
      rating: 5,
      comment: 'Auto-école sérieuse avec des tarifs abordables. Le suivi personnalisé m\'a beaucoup aidée. Merci à toute l\'équipe !',
      location: 'Guédiawaye'
    },
    {
      id: 4,
      name: 'Ibrahima Ndiaye',
      category: 'Catégorie A',
      rating: 5,
      comment: 'Très bon accompagnement pour le permis moto. Les moniteurs connaissent bien la circulation à Dakar. Formation adaptée aux réalités locales.',
      location: 'Médina'
    },
    {
      id: 5,
      name: 'Aïssatou Ba',
      category: 'Catégorie B',
      rating: 4,
      comment: 'Bonne expérience globale. Les cours vidéo en ligne sont très pratiques et les instructeurs sont compétents.',
      location: 'Parcelles Assainies'
    },
    {
      id: 6,
      name: 'Ousmane Diop',
      category: 'Catégorie D',
      rating: 5,
      comment: 'Formation exceptionnelle pour le transport en commun. Tout le matériel pédagogique était à jour et pertinent.',
      location: 'Grand Yoff'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Témoignages de nos Élèves
          </h2>
          <p className="text-xl text-gray-600">
            Découvrez ce que disent nos élèves de leur expérience avec AutoÉcole Pro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-green-600 opacity-50" />
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.category}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-green-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Rejoignez nos Élèves Satisfaits !
            </h3>
            <p className="text-gray-600 mb-6">
              Plus de 2000 élèves nous ont fait confiance pour obtenir leur permis de conduire. 
              Pourquoi pas vous ?
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
              Commencer Ma Formation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;