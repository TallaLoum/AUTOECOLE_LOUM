import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { User, BookOpen, CreditCard, LogOut, Play, Clock, CheckCircle } from 'lucide-react'

const Dashboard = () => {
  const { student, logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  const getPrice = (category: string) => {
    switch (category) {
      case 'A': return '75,000'
      case 'B': return '120,000'
      case 'C': return '200,000'
      case 'D': return '250,000'
      default: return '0'
    }
  }

  const mockProgress = {
    videosWatched: 8,
    totalVideos: 15,
    practicalHours: 12,
    totalPracticalHours: 25,
    theoryHours: 20,
    totalTheoryHours: 30
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Tableau de Bord - {student?.first_name} {student?.last_name}
            </h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
            >
              <LogOut className="h-5 w-5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informations Personnelles */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-6">
              <User className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-bold text-gray-900">Mes Informations</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Nom Complet</label>
                <p className="text-gray-900">{student?.first_name} {student?.last_name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-gray-900">{student?.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Téléphone</label>
                <p className="text-gray-900">{student?.phone}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Adresse</label>
                <p className="text-gray-900">{student?.address}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Catégorie</label>
                <p className="text-gray-900">Catégorie {student?.category}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Montant Formation</label>
                <p className="text-green-600 font-bold">{getPrice(student?.category || '')} FCFA</p>
              </div>
            </div>
          </div>

          {/* Progression */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <Play className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Vidéos Vues</h3>
                <p className="text-3xl font-bold text-blue-600">{mockProgress.videosWatched}/{mockProgress.totalVideos}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(mockProgress.videosWatched / mockProgress.totalVideos) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Heures Pratiques</h3>
                <p className="text-3xl font-bold text-green-600">{mockProgress.practicalHours}/{mockProgress.totalPracticalHours}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${(mockProgress.practicalHours / mockProgress.totalPracticalHours) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <BookOpen className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Heures Théoriques</h3>
                <p className="text-3xl font-bold text-yellow-600">{mockProgress.theoryHours}/{mockProgress.totalTheoryHours}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                  <div 
                    className="bg-yellow-600 h-2 rounded-full" 
                    style={{ width: `${(mockProgress.theoryHours / mockProgress.totalTheoryHours) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Actions Rapides */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Actions Rapides</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200">
                  <Play className="h-6 w-6 text-blue-600" />
                  <span className="font-medium text-blue-900">Continuer les Vidéos</span>
                </button>
                <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200">
                  <BookOpen className="h-6 w-6 text-green-600" />
                  <span className="font-medium text-green-900">Tests de Code</span>
                </button>
                <button className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors duration-200">
                  <Clock className="h-6 w-6 text-yellow-600" />
                  <span className="font-medium text-yellow-900">Réserver une Leçon</span>
                </button>
                <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors duration-200">
                  <CreditCard className="h-6 w-6 text-purple-600" />
                  <span className="font-medium text-purple-900">Paiements</span>
                </button>
              </div>
            </div>

            {/* Prochaines Étapes */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Prochaines Étapes</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-green-900">Terminer les 7 vidéos restantes</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <span className="text-yellow-900">Compléter 13 heures de conduite pratique</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <span className="text-blue-900">Passer l'examen blanc</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard