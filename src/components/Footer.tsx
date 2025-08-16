import React from "react";
import { Link } from "react-router-dom";
import { Car, Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Car className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold">
                AUTO ÉCOLE LOUM BEUGUE BAMBA
              </span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Votre partenaire de confiance pour obtenir votre permis de
              conduire au Sénégal. Formation professionnelle et accompagnement
              personnalisé.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-300 hover:text-green-400 cursor-pointer transition-colors duration-200" />
              <Instagram className="h-6 w-6 text-gray-300 hover:text-green-400 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Nos Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/cours"
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  Cours de Conduite
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  Code de la Route
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  Conduite Accompagnée
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  Stage de Récupération
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  Formation Continue
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Catégories de Permis</h3>
            <ul className="space-y-3">
              <li className="text-gray-300">Catégorie A - Motocyclettes</li>
              <li className="text-gray-300">Catégorie B - Voitures</li>
              <li className="text-gray-300">Catégorie C - Poids Lourds</li>
              <li className="text-gray-300">
                Catégorie D - Transport EN COMMUN
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">
                  GUÉDIAWAYE, MARCHÉ BOU BESS, Dakar
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">+221 33 8949137</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">+221 777838732</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">nianeloum2014@gmail.com</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-700">
              <h4 className="font-semibold mb-3">Paiements Acceptés</h4>
              <div className="flex space-x-4">
                <div className="bg-orange-500 text-white px-3 py-1 rounded text-sm font-semibold">
                  Wave
                </div>
                <div className="bg-orange-500 text-white px-3 py-1 rounded text-sm font-semibold">
                  Orange Money
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 AutoÉcole Pro. Tous droits réservés. | Agréé par l'État du
            Sénégal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
