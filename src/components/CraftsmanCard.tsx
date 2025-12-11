import { Star, MapPin, Briefcase } from 'lucide-react';
import type { Craftsman } from '../App';

type CraftsmanCardProps = {
  craftsman: Craftsman;
  onClick: () => void;
};

export function CraftsmanCard({ craftsman, onClick }: CraftsmanCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 text-left w-full"
    >
      <div className="flex items-start gap-4">
        <img
          src={craftsman.photo}
          alt={craftsman.name}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h4 className="truncate">{craftsman.name}</h4>
          <p className="text-gray-600 mb-2">{craftsman.category}</p>
          
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-gray-900">{craftsman.rating}</span>
              <span className="text-gray-500">({craftsman.reviewCount})</span>
            </div>
            
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{craftsman.distance} mi</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-600">
          <Briefcase className="w-4 h-4" />
          <span>{craftsman.completedJobs} travaux réalisés</span>
        </div>
        <div>
          <span className="text-[#D4824C]">{craftsman.hourlyRate}€/h</span>
        </div>
      </div>
    </button>
  );
}