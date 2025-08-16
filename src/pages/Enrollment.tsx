import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Car,
  CreditCard,
  CheckCircle,
} from "lucide-react";
import { signUp } from "../lib/supabase";

const Enrollment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    category: "B",
    paymentMethod: "wave",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation du mot de passe
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setIsSubmitting(true);

    try {
      const studentData = {
        email: formData.email,
        password: formData.password, // En production, hasher le mot de passe
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        address: formData.address,
        category: formData.category as "A" | "B" | "C" | "D",
        payment_method: formData.paymentMethod as
          | "wave"
          | "orange"
          | "installment",
        is_active: true,
      };

      const { data, error } = await signUp(studentData);

      if (error) {
        if (error.code === "23505") {
          // Erreur de contrainte unique (email déjà existant)
          setError("Cette adresse email est déjà utilisée");
        } else {
          setError("Erreur lors de l'inscription. Veuillez réessayer.");
        }
        return;
      }

      setIsSubmitted(true);
    } catch (err) {
      setError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setError("");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      address: "",
      category: "B",
      paymentMethod: "wave",
    });
  };

  if (isSubmitted) {
    return (
      <div className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-50 rounded-2xl p-12">
            <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Inscription Réussie !
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Merci {formData.firstName} ! Votre inscription a été enregistrée
              avec succès. Notre équipe vous contactera dans les 24 heures pour
              finaliser votre dossier.
            </p>
            <div className="bg-white rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">
                Récapitulatif de votre inscription :
              </h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-600">Email :</span>
                  <span className="font-semibold">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Nom complet :</span>
                  <span className="font-semibold">
                    {formData.firstName} {formData.lastName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Catégorie :</span>
                  <span className="font-semibold">
                    Catégorie {formData.category}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Montant :</span>
                  <span className="font-semibold text-green-600">
                    {formData.category === "A"
                      ? "100,000"
                      : formData.category === "B"
                      ? "120,000"
                      : formData.category === "C"
                      ? "150,000"
                      : "150,000"}{" "}
                    FCFA
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <button
                onClick={() => navigate("/connexion")}
                className="w-full bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
              >
                Se Connecter Maintenant
              </button>
              <button
                onClick={resetForm}
                className="w-full border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors duration-200"
              >
                Nouvelle Inscription
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Inscription en Ligne
          </h1>
          <p className="text-xl text-gray-600">
            Inscrivez-vous facilement et commencez votre formation dès
            aujourd'hui
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline h-4 w-4 mr-2" />
                  Prénom *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre prénom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline h-4 w-4 mr-2" />
                  Nom *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Votre nom"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-2" />
                Email *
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CreditCard className="inline h-4 w-4 mr-2" />
                  Mot de Passe *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Minimum 6 caractères"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CreditCard className="inline h-4 w-4 mr-2" />
                  Confirmer le Mot de Passe *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="Répétez le mot de passe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-2" />
                Téléphone *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                placeholder="+221 XX XXX XX XX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline h-4 w-4 mr-2" />
                Adresse *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                placeholder="Votre adresse complète"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Car className="inline h-4 w-4 mr-2" />
                  Catégorie de Permis *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="A">
                    Catégorie A - Motocyclettes (100,000 FCFA)
                  </option>
                  <option value="B">
                    Catégorie B - Voitures (120,000 FCFA)
                  </option>
                  <option value="C">
                    Catégorie C - Poids lourds (150,000 FCFA)
                  </option>
                  <option value="D">
                    Catégorie D - Transport EN COMMUN (150,000 FCFA)
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <CreditCard className="inline h-4 w-4 mr-2" />
                  Mode de Paiement *
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="wave">Wave Money</option>
                  <option value="orange">Orange Money</option>
                  <option value="installment">Paiement Échelonné</option>
                </select>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-3">
                Récapitulatif de votre inscription :
              </h4>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Catégorie sélectionnée :</span>
                <span className="font-semibold">
                  Catégorie {formData.category}
                </span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Montant :</span>
                <span className="font-semibold text-green-600">
                  {formData.category === "A"
                    ? "100,000"
                    : formData.category === "B"
                    ? "120,000"
                    : formData.category === "C"
                    ? "150,000"
                    : "150,000"}{" "}
                  FCFA
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Email de connexion :</span>
                <span className="font-semibold">
                  {formData.email || "Non renseigné"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Mode de paiement :</span>
                <span className="font-semibold capitalize">
                  {formData.paymentMethod === "wave"
                    ? "Wave Money"
                    : formData.paymentMethod === "orange"
                    ? "Orange Money"
                    : "Paiement Échelonné"}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
            >
              {isSubmitting
                ? "Inscription en cours..."
                : "S'inscrire Maintenant"}
            </button>
          </form>
        </div>

        {/* Additional Information */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-green-50 p-6 rounded-2xl text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">
              Inscription Rapide
            </h3>
            <p className="text-gray-600 text-sm">
              Processus d'inscription simple et sécurisé
            </p>
          </div>
          <div className="bg-yellow-50 p-6 rounded-2xl text-center">
            <Phone className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">
              Contact Immédiat
            </h3>
            <p className="text-gray-600 text-sm">
              Notre équipe vous contacte sous 24h
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-2xl text-center">
            <Car className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">
              Formation Immédiate
            </h3>
            <p className="text-gray-600 text-sm">
              Commencez votre formation dès la semaine suivante
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enrollment;
