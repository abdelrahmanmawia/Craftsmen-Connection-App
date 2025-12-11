import { useState } from 'react';
import { Search, Hammer, Wrench, Paintbrush, Zap, Droplets, Drill, Trees, HardHat } from 'lucide-react';
import { CraftsmanCard } from './CraftsmanCard';
import { CategoryCard } from './CategoryCard';
import { mockCraftsmen } from '../data/mockData';
import type { Craftsman } from '../App';
import logo from 'figma:asset/92f72057da45407579fcc079d051dbea45c10ee3.png';

const categories = [
  { name: 'Plomberie', icon: Droplets, color: 'bg-[#3B5166]' },
  { name: 'Électricité', icon: Zap, color: 'bg-[#D4824C]' },
  { name: 'Menuiserie', icon: Hammer, color: 'bg-[#3B5166]' },
  { name: 'Peinture', icon: Paintbrush, color: 'bg-[#D4824C]' },
  { name: 'Climatisation', icon: Wrench, color: 'bg-[#3B5166]' },
  { name: 'Jardinage', icon: Trees, color: 'bg-[#D4824C]' },
  { name: 'Maçonnerie', icon: HardHat, color: 'bg-[#3B5166]' },
  { name: 'Bricolage', icon: Drill, color: 'bg-[#D4824C]' },
];

type HomeProps = {
  onSelectCraftsman: (craftsman: Craftsman) => void;
  onBack: () => void;
};

export function Home({ onSelectCraftsman, onBack }: HomeProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCraftsmen = mockCraftsmen.filter(craftsman => {
    const matchesSearch = craftsman.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         craftsman.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || craftsman.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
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
      <div className="bg-gradient-to-br from-[#3B5166] to-[#2A3D4F] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-2">Trouvez l'Artisan Parfait</h2>
          <p className="text-center text-blue-100 mb-8">
            La bonne personne, pour le bon travail.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un service ou un artisan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4824C]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="mb-6">Parcourir par Catégorie</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              category={category}
              isSelected={selectedCategory === category.name}
              onClick={() => setSelectedCategory(
                selectedCategory === category.name ? null : category.name
              )}
            />
          ))}
        </div>
      </div>

      {/* Craftsmen List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h3>
            {selectedCategory ? `Spécialistes ${selectedCategory}` : 'Artisans Disponibles'}
          </h3>
          <p className="text-gray-600">
            {filteredCraftsmen.length} artisans trouvés
          </p>
        </div>
        
        {filteredCraftsmen.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCraftsmen.map((craftsman) => (
              <CraftsmanCard
                key={craftsman.id}
                craftsman={craftsman}
                onClick={() => onSelectCraftsman(craftsman)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucun artisan trouvé. Essayez d'ajuster votre recherche.</p>
          </div>
        )}
      </div>
    </div>
  );
}