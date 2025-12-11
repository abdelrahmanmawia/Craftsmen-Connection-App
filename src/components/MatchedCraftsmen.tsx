import { useState } from 'react';
import { ArrowLeft, Filter, Star, MapPin, Briefcase, AlertCircle } from 'lucide-react';
import { CraftsmanCard } from './CraftsmanCard';
import { mockCraftsmen } from '../data/mockData';
import logo from 'figma:asset/92f72057da45407579fcc079d051dbea45c10ee3.png';
import type { Craftsman, JobRequest } from '../App';

type MatchedCraftsmenProps = {
  jobRequest: JobRequest;
  onSelectCraftsman: (craftsman: Craftsman) => void;
  onBack: () => void;
};

export function MatchedCraftsmen({ jobRequest, onSelectCraftsman, onBack }: MatchedCraftsmenProps) {
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'distance'>('rating');

  // Filter craftsmen by category
  const matchedCraftsmen = mockCraftsmen.filter(
    (craftsman) => craftsman.category === jobRequest.category
  );

  // Sort craftsmen
  const sortedCraftsmen = [...matchedCraftsmen].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price') return a.hourlyRate - b.hourlyRate;
    if (sortBy === 'distance') return a.distance - b.distance;
    return 0;
  });

  const getUrgencyColor = (urgency: string) => {
    if (urgency === 'high') return 'bg-red-100 text-red-700 border-red-200';
    if (urgency === 'medium') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-green-100 text-green-700 border-green-200';
  };

  const getUrgencyText = (urgency: string) => {
    if (urgency === 'high') return 'Urgent';
    if (urgency === 'medium') return 'Moyen';
    return 'Faible';
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <img src={logo} alt="Allo M3allem" className="h-10" />
            </div>
            <button 
              onClick={onBack}
              className="px-4 py-2 border-2 border-[#D4824C] text-[#D4824C] rounded-lg hover:bg-[#FDF3ED] transition-colors"
            >
              Nouvelle Recherche
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Job Request Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
            <div className="flex-1">
              <h2 className="mb-2">Votre Demande</h2>
              <p className="text-gray-700 mb-4">{jobRequest.problem}</p>
              
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#3B5166] text-white rounded-full">
                  {jobRequest.category}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                  <MapPin className="w-4 h-4" />
                  {jobRequest.location}
                </span>
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border ${getUrgencyColor(jobRequest.urgency)}`}>
                  <AlertCircle className="w-4 h-4" />
                  {getUrgencyText(jobRequest.urgency)}
                </span>
                {jobRequest.budget && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full">
                    Budget: {jobRequest.budget} DH
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="mb-1">
                Artisans Recommandés
              </h3>
              <p className="text-gray-600">
                {sortedCraftsmen.length} {sortedCraftsmen.length === 1 ? 'artisan trouvé' : 'artisans trouvés'} pour {jobRequest.category}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'price' | 'distance')}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
              >
                <option value="rating">Meilleure note</option>
                <option value="price">Prix bas en premier</option>
                <option value="distance">Plus proche</option>
              </select>
            </div>
          </div>

          {/* Priority Badge for Urgent Jobs */}
          {jobRequest.urgency === 'high' && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="text-red-800">
                    Nous avons notifié ces artisans de votre demande urgente. Ils vous contacteront rapidement.
                  </p>
                </div>
              </div>
            </div>
          )}

          {sortedCraftsmen.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCraftsmen.map((craftsman) => (
                <CraftsmanCard
                  key={craftsman.id}
                  craftsman={craftsman}
                  onClick={() => onSelectCraftsman(craftsman)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-500 mb-4">
                Aucun artisan disponible pour cette catégorie actuellement.
              </p>
              <button
                onClick={onBack}
                className="px-6 py-3 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
              >
                Modifier la Recherche
              </button>
            </div>
          )}
        </div>

        {/* How It Works */}
        <div className="bg-[#3B5166] text-white rounded-xl p-8 mt-12">
          <h3 className="text-center mb-8">Comment Ça Marche ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white">1</span>
              </div>
              <h4 className="mb-2">Choisissez un Artisan</h4>
              <p className="text-blue-100">Consultez les profils et sélectionnez l'artisan qui vous convient</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white">2</span>
              </div>
              <h4 className="mb-2">Réservez</h4>
              <p className="text-blue-100">Prenez rendez-vous directement avec l'artisan</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#D4824C] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white">3</span>
              </div>
              <h4 className="mb-2">Problème Résolu</h4>
              <p className="text-blue-100">L'artisan intervient et résout votre problème</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
