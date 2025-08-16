import React from "react";
import { Link } from "react-router-dom";
import { Check, Car, Truck, Bike } from "lucide-react";

const Pricing = () => {
  const pricingPlans = [
    {
      category: "Catégorie A",
      icon: Bike,
      price: "100,000",
      currency: "FCFA",
      description: "Motocyclettes légères",
      features: [
        "20 heures de cours théoriques",
        "15 heures de conduite pratique",
        "Matériel pédagogique inclus",
        "Examen blanc gratuit",
        "Suivi personnalisé",
      ],
      popular: false,
      color: "from-blue-500 to-blue-600",
    },
    {
      category: "Catégorie B",
      icon: Car,
      price: "120,000",
      currency: "FCFA",
      description: "Véhicules particuliers",
      features: [
        "30 heures de cours théoriques",
        "25 heures de conduite pratique",
        "Matériel pédagogique complet",
        "3 examens blancs gratuits",
        "Suivi personnalisé",
        "Formation conduite défensive",
      ],
      popular: true,
      color: "from-green-500 to-green-600",
    },
    {
      category: "Catégorie C",
      icon: Truck,
      price: "150,000",
      currency: "FCFA",
      description: "Poids lourds",
      features: [
        "40 heures de cours théoriques",
        "35 heures de conduite pratique",
        "Formation sécurité routière",
        "Manipulation du véhicule",
        "Réglementation transport",
      ],
      popular: false,
      color: "from-orange-500 to-orange-600",
    },
    {
      category: "Catégorie D",
      icon: Truck,
      price: "150,000",
      currency: "FCFA",
      description: "Transport en commun",
      features: [
        "45 heures de cours théoriques",
        "40 heures de conduite pratique",
        "Formation passagers",
        "Sécurité transport public",
        "Réglementation spécialisée",
      ],
      popular: false,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nos Tarifs par Catégorie
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des formations complètes et abordables pour tous les types de permis
            de conduire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {pricingPlans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={plan.category}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                  plan.popular
                    ? "ring-2 ring-green-500 transform scale-105"
                    : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-b-lg text-sm font-semibold">
                    Plus Populaire
                  </div>
                )}

                <div
                  className={`bg-gradient-to-r ${plan.color} p-6 text-white`}
                >
                  <div className="flex items-center justify-center mb-4">
                    <IconComponent className="h-12 w-12" />
                  </div>
                  <h3 className="text-xl font-bold text-center">
                    {plan.category}
                  </h3>
                  <p className="text-center text-sm opacity-90 mt-2">
                    {plan.description}
                  </p>
                </div>

                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-3xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-2">{plan.currency}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/inscription"
                    className={`block w-full py-3 rounded-lg font-semibold transition-all duration-200 text-center ${
                      plan.popular
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "border-2 border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600"
                    }`}
                  >
                    Choisir ce Plan
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Modalités de Paiement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">W</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Wave Money</h4>
              <p className="text-gray-600 text-sm">Paiement mobile sécurisé</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">OM</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Orange Money</h4>
              <p className="text-gray-600 text-sm">Transfert d'argent mobile</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">€</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Paiement Échelonné
              </h4>
              <p className="text-gray-600 text-sm">
                Facilités de paiement disponibles
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
            <h3 className="text-2xl font-bold text-white text-center">
              Comparaison Détaillée des Formations
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Caractéristiques
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Cat. A
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Cat. B
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Cat. C
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    Cat. D
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    Heures théoriques
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    20h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    30h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    40h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    45h
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    Heures pratiques
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    15h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    25h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    35h
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    40h
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    Examens blancs
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    1
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    3
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    2
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-gray-600">
                    2
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    Support pédagogique
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Check className="h-5 w-5 text-green-500 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
