import React from 'react';
import { Award, Users, MapPin, Clock, Star, Quote } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: "Modou LOUM",
      role: "Directeur & Fondateur",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      experience: "20 ans d'expérience",
      description: "Passionné par la formation routière depuis plus de 20 ans"
    },
    {
      name: "Fatou Seck",
      role: "Instructrice Senior",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400",
      experience: "12 ans d'expérience",
      description: "Spécialisée dans la formation des nouveaux conducteurs"
    },
    {
      name: "Mamadou Fall",
      role: "Instructeur Poids Lourds",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
      experience: "15 ans d'expérience",
      description: "Expert en formation pour véhicules lourds et transport"
    },
    {
      name: "Aïssatou Ba",
      role: "Responsable Administrative",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=400",
      experience: "8 ans d'expérience",
      description: "Gestion des inscriptions et suivi des élèves"
    }
  ];

  return (
    <section id="apropos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Qui Sommes-Nous ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AutoÉcole Pro est une institution de formation de conduite reconnue au Sénégal, 
            dédiée à former des conducteurs responsables et compétents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Notre Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Depuis plus de 15 ans, nous nous engageons à fournir une formation de conduite 
              de qualité supérieure, adaptée aux réalités du trafic sénégalais. Notre équipe 
              d'instructeurs certifiés utilise des méthodes d'enseignement modernes et efficaces.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Award className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Certification</h4>
                  <p className="text-sm text-gray-600">Agréé par l'État</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-yellow-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Instructeurs</h4>
                  <p className="text-sm text-gray-600">Experts qualifiés</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-6 w-6 text-red-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Localisation</h4>
                  <p className="text-sm text-gray-600">Dakar, Sénégal</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Horaires</h4>
                  <p className="text-sm text-gray-600">7j/7 disponible</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-yellow-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Nos Valeurs</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sécurité</h4>
                  <p className="text-gray-600">Formation axée sur la sécurité routière et la prévention des accidents</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Excellence</h4>
                  <p className="text-gray-600">Standards élevés d'enseignement et suivi personnalisé</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Proximité</h4>
                  <p className="text-gray-600">Accompagnement personnalisé et relation de confiance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une équipe d'experts dédiés à votre réussite
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                  <p className="text-green-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-sm text-gray-500 mb-3">{member.experience}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                  
                  <div className="flex items-center mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Director's Message */}
        <div className="mt-20 bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Quote className="h-12 w-12 text-green-600 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Message du Directeur
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                "Depuis la création d'AutoÉcole Pro, notre mission est de former des conducteurs 
                responsables et compétents. Nous nous engageons à offrir une formation de qualité 
                supérieure, adaptée aux réalités du trafic sénégalais, avec des instructeurs 
                expérimentés et des méthodes pédagogiques modernes."
              </p>
              <div className="flex items-center space-x-4">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Amadou Diallo"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">Amadou Diallo</p>
                  <p className="text-green-600">Directeur & Fondateur</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Amadou Diallo - Directeur"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">20+</p>
                  <p className="text-sm text-gray-600">Années d'expérience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;