import { Search, FileText, Star, Shield, Clock, Users } from 'lucide-react';
import logo from '../assets/36e4e8ea-9bb3-4809-b949-2c73cf43282b-removebg-preview.png';

type LandingPageProps = {
  onBrowse: () => void;
  onPostProblem: () => void;
};

export function LandingPage({ onBrowse, onPostProblem }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3s">
              <img src={logo} alt="Allo M3allem" className="h-12" />
            </div>
            <button className="px-4 py-2 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors">
              Devenir Artisan
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#3B5166] to-[#2A3D4F] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">Trouvez le Meilleur Artisan</h1>
          <p className="text-blue-100 mb-12 max-w-2xl mx-auto">
            La bonne personne, pour le bon travail. Connectez-vous avec des artisans qualifiés près de chez vous.
          </p>

          {/* Two Main Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Post Problem Card */}
            <button
              onClick={onPostProblem}
              className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 text-left"
            >
              <div className="w-16 h-16 bg-[#D4824C] rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h2 className="mb-3">Poster un Problème</h2>
              <p className="text-gray-600 mb-6">
                Décrivez votre problème et recevez des recommandations d'artisans adaptés à vos besoins.
              </p>
              <div className="flex items-center gap-2 text-[#D4824C]">
                <span>Commencer</span>
                <span>→</span>
              </div>
            </button>

            {/* Browse Craftsmen Card */}
            <button
              onClick={onBrowse}
              className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 text-left"
            >
              <div className="w-16 h-16 bg-[#3B5166] rounded-full flex items-center justify-center mb-6">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h2 className="mb-3">Parcourir les Artisans</h2>
              <p className="text-gray-600 mb-6">
                Explorez tous nos artisans qualifiés par catégorie et trouvez celui qui vous convient.
              </p>
              <div className="flex items-center gap-2 text-[#3B5166]">
                <span>Explorer</span>
                <span>→</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Pourquoi Choisir Allo M3allem ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#D4824C]" />
              </div>
              <h3 className="mb-2">Artisans Vérifiés</h3>
              <p className="text-gray-600">
                Tous nos artisans sont vérifiés et qualifiés
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-[#D4824C]" />
              </div>
              <h3 className="mb-2">Avis Clients</h3>
              <p className="text-gray-600">
                Notes et avis authentiques de vrais clients
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-[#D4824C]" />
              </div>
              <h3 className="mb-2">Réponse Rapide</h3>
              <p className="text-gray-600">
                Obtenez des réponses en quelques heures
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#D4824C]" />
              </div>
              <h3 className="mb-2">Large Réseau</h3>
              <p className="text-gray-600">
                Des centaines d'artisans dans toutes les régions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Comment Ça Marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mb-4">
                <span className="text-white">1</span>
              </div>
              <h3 className="mb-3">Décrivez ou Cherchez</h3>
              <p className="text-gray-600">
                Postez votre problème ou parcourez nos artisans par catégorie
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mb-4">
                <span className="text-white">2</span>
              </div>
              <h3 className="mb-3">Comparez et Choisissez</h3>
              <p className="text-gray-600">
                Consultez les profils, les avis et les tarifs pour faire votre choix
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mb-4">
                <span className="text-white">3</span>
              </div>
              <h3 className="mb-3">Réservez</h3>
              <p className="text-gray-600">
                Prenez rendez-vous directement avec l'artisan de votre choix
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#3B5166] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Prêt à Commencer ?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Trouvez l'artisan parfait pour votre projet en quelques clics
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onPostProblem}
              className="px-8 py-4 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
            >
              Poster un Problème
            </button>
            <button
              onClick={onBrowse}
              className="px-8 py-4 bg-white text-[#3B5166] rounded-lg hover:bg-gray-100 transition-colors"
            >
              Parcourir les Artisans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
