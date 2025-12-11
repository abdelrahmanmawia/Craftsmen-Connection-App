import { useState } from 'react';
import { MapPin, AlertCircle, DollarSign, Droplets, Zap, Hammer, Paintbrush, Wrench, Trees, HardHat, Drill } from 'lucide-react';
import logo from 'figma:asset/92f72057da45407579fcc079d051dbea45c10ee3.png';
import type { JobRequest } from '../App';

const categories = [
  { name: 'Plomberie', icon: Droplets },
  { name: 'Électricité', icon: Zap },
  { name: 'Menuiserie', icon: Hammer },
  { name: 'Peinture', icon: Paintbrush },
  { name: 'Climatisation', icon: Wrench },
  { name: 'Jardinage', icon: Trees },
  { name: 'Maçonnerie', icon: HardHat },
  { name: 'Bricolage', icon: Drill },
];

type PostProblemProps = {
  onSubmit: (request: JobRequest) => void;
  onBack: () => void;
};

export function PostProblem({ onSubmit, onBack }: PostProblemProps) {
  const [problem, setProblem] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high'>('medium');
  const [budget, setBudget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      problem,
      category,
      location,
      urgency,
      budget,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <img src={logo} alt="Allo M3allem" className="h-10" />
            </div>
            <button className="px-4 py-2 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors">
              Devenir Artisan
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#3B5166] to-[#2A3D4F] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-3">Décrivez Votre Problème</h1>
          <p className="text-blue-100">
            Nous trouverons les meilleurs artisans pour vous aider
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Problem Description */}
            <div>
              <label htmlFor="problem" className="block text-gray-700 mb-2">
                Décrivez votre problème *
              </label>
              <textarea
                id="problem"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                required
                rows={4}
                placeholder="Ex: J'ai une fuite d'eau dans ma cuisine qui nécessite une réparation urgente..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C] resize-none"
              />
            </div>

            {/* Category Selection */}
            <div>
              <label className="block text-gray-700 mb-3">
                Sélectionnez une catégorie *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setCategory(cat.name)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                        category === cat.name
                          ? 'border-[#D4824C] bg-[#FDF3ED]'
                          : 'border-gray-200 hover:border-[#D4824C]/50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${category === cat.name ? 'text-[#D4824C]' : 'text-gray-600'}`} />
                      <span className="text-gray-900">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="block text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Votre localisation *
              </label>
              <input
                type="text"
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                placeholder="Ex: Casablanca, Hay Mohammadi"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
              />
              <p className="text-gray-500 mt-1">Nous utiliserons cette information pour trouver des artisans près de chez vous</p>
            </div>

            {/* Urgency */}
            <div>
              <label className="block text-gray-700 mb-3">
                <AlertCircle className="w-4 h-4 inline mr-1" />
                Niveau d'urgence *
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setUrgency('low')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    urgency === 'low'
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-green-600 mb-1">Faible</div>
                    <div className="text-gray-600">Dans la semaine</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency('medium')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    urgency === 'medium'
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-gray-200 hover:border-yellow-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-yellow-600 mb-1">Moyen</div>
                    <div className="text-gray-600">Sous 2-3 jours</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency('high')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    urgency === 'high'
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-200 hover:border-red-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-red-600 mb-1">Urgent</div>
                    <div className="text-gray-600">Aujourd'hui</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label htmlFor="budget" className="block text-gray-700 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Budget estimé (optionnel)
              </label>
              <select
                id="budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
              >
                <option value="">Sélectionnez un budget</option>
                <option value="0-500">Moins de 500 DH</option>
                <option value="500-1000">500 - 1000 DH</option>
                <option value="1000-2000">1000 - 2000 DH</option>
                <option value="2000-5000">2000 - 5000 DH</option>
                <option value="5000+">Plus de 5000 DH</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!problem || !category || !location}
              className="w-full px-6 py-4 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Trouver des Artisans
            </button>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-6 h-6 text-[#D4824C]" />
            </div>
            <h4 className="mb-2">Gratuit</h4>
            <p className="text-gray-600">Poster votre problème est 100% gratuit</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6 text-[#D4824C]" />
            </div>
            <h4 className="mb-2">Artisans Locaux</h4>
            <p className="text-gray-600">Nous trouvons des artisans près de chez vous</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="w-12 h-12 bg-[#FDF3ED] rounded-full flex items-center justify-center mx-auto mb-3">
              <DollarSign className="w-6 h-6 text-[#D4824C]" />
            </div>
            <h4 className="mb-2">Meilleurs Prix</h4>
            <p className="text-gray-600">Comparez et choisissez l'artisan qui vous convient</p>
          </div>
        </div>
      </div>
    </div>
  );
}