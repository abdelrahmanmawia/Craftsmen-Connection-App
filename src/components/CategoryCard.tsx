import { LucideIcon } from 'lucide-react';

type Category = {
  name: string;
  icon: LucideIcon;
  color: string;
};

type CategoryCardProps = {
  category: Category;
  isSelected: boolean;
  onClick: () => void;
};

export function CategoryCard({ category, isSelected, onClick }: CategoryCardProps) {
  const Icon = category.icon;
  
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all ${
        isSelected
          ? 'bg-[#FDF3ED] border-2 border-[#D4824C] shadow-md'
          : 'bg-white border-2 border-transparent hover:shadow-md'
      }`}
    >
      <div className={`${category.color} p-3 rounded-full`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <span className="text-gray-900 text-center">{category.name}</span>
    </button>
  );
}