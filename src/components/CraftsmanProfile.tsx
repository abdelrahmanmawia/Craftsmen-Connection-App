import { ArrowLeft, Star, MapPin, Briefcase, CheckCircle, Calendar } from 'lucide-react';
import type { Craftsman } from '../App';

type CraftsmanProfileProps = {
  craftsman: Craftsman;
  onBack: () => void;
  onBookNow: (craftsman: Craftsman) => void;
};

const mockReviews = [
  {
    id: '1',
    author: 'Sarah Benali',
    rating: 5,
    comment: 'Excellent travail ! Très professionnel et a terminé le travail plus tôt que prévu.',
    date: 'Il y a 2 semaines',
  },
  {
    id: '2',
    author: 'Mohamed Alami',
    rating: 5,
    comment: 'Très compétent et sympathique. Je ferai certainement appel à lui de nouveau.',
    date: 'Il y a 1 mois',
  },
  {
    id: '3',
    author: 'Fatima Zahiri',
    rating: 4,
    comment: 'Travail de qualité. Petit retard mais bonne communication tout au long.',
    date: 'Il y a 2 mois',
  },
];

export function CraftsmanProfile({ craftsman, onBack, onBookNow }: CraftsmanProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour à la recherche
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <img
              src={craftsman.photo}
              alt={craftsman.name}
              className="w-32 h-32 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h2 className="mb-1">{craftsman.name}</h2>
                  <p className="text-gray-600 mb-3">Spécialiste {craftsman.category}</p>
                  
                  <div className="flex items-center gap-4 flex-wrap mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-gray-900">{craftsman.rating}</span>
                      <span className="text-gray-600">({craftsman.reviewCount} avis)</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-gray-600">
                      <MapPin className="w-5 h-5" />
                      <span>À {craftsman.distance} km</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-gray-600">
                      <Briefcase className="w-5 h-5" />
                      <span>{craftsman.completedJobs} travaux</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-[#D4824C] mb-2">{craftsman.hourlyRate}€/heure</div>
                  <button
                    onClick={() => onBookNow(craftsman)}
                    className="px-6 py-3 bg-[#D4824C] text-white rounded-lg hover:bg-[#C67340] transition-colors"
                  >
                    Réserver
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg inline-flex">
                <Calendar className="w-4 h-4" />
                <span>{craftsman.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-6">
          <h3 className="mb-4">À Propos</h3>
          <p className="text-gray-700 mb-6">{craftsman.bio}</p>
          
          <h4 className="mb-3">Compétences & Expertise</h4>
          <div className="flex flex-wrap gap-2">
            {craftsman.skills.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-1 px-3 py-1 bg-[#FDF3ED] text-[#3B5166] rounded-full"
              >
                <CheckCircle className="w-4 h-4" />
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h3 className="mb-6">Avis</h3>
          <div className="space-y-6">
            {mockReviews.map((review) => (
              <div key={review.id} className="pb-6 border-b border-gray-100 last:border-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-gray-900">{review.author}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-gray-500">{review.date}</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}