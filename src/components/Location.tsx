import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

const Location = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Notre Emplacement
          </h2>
          <p className="text-xl text-gray-600">
            Situés au cœur de Dakar, facilement accessible en transport en commun
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Informations de Contact</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Adresse</h4>
                  <p className="text-gray-600">
                    Avenue Bourguiba, Plateau<br />
                    Dakar, Sénégal
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Téléphone</h4>
                  <p className="text-gray-600">+221 33 XXX XX XX</p>
                  <p className="text-gray-600">+221 77 XXX XX XX</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">contact@autoecolepro.sn</p>
                  <p className="text-gray-600">info@autoecolepro.sn</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Horaires d'Ouverture</h4>
                  <div className="text-gray-600">
                    <p>Lundi - Vendredi: 8h00 - 18h00</p>
                    <p>Samedi: 8h00 - 15h00</p>
                    <p>Dimanche: 9h00 - 13h00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                <Navigation className="h-5 w-5" />
                <span>Obtenir l'Itinéraire</span>
              </button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-br from-green-100 to-yellow-100 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Carte Interactive</h3>
                <p className="text-gray-600 mb-4">
                  AutoÉcole Pro - Avenue Bourguiba, Plateau, Dakar
                </p>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200">
                  Voir sur Google Maps
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Points de Repère</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• À 100m de la Place de l'Indépendance</li>
                <li>• Face à la Banque Centrale</li>
                <li>• Arrêt de bus: Plateau Centre</li>
                <li>• Parking disponible</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;