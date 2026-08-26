import React from 'react';
import { Link } from 'react-router-dom';
import { Chip } from './Chip';

interface AdventureCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  difficulty: 'Hard' | 'Moderate' | 'Easy';
  icon: string;
}

export const AdventureCard: React.FC<AdventureCardProps> = ({
  id,
  title,
  description,
  imageUrl,
  imageAlt,
  difficulty,
  icon
}) => {
  return (
    <div className="group md:rounded-none rounded-[24px] overflow-hidden bg-surface-lowest shadow-sm md:shadow-none hover:shadow-xl transition-all duration-300 border border-outline/5 md:border-none md:hover:-translate-y-0 cursor-pointer flex flex-col h-full relative">
      {/* Image Area */}
      <div className="relative h-48 md:h-32 lg:h-48 w-full overflow-hidden">
        <img 
          alt={imageAlt} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          src={imageUrl} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"></div>
        <div className="absolute bottom-4 left-4 flex gap-2">
          <Chip variant={difficulty} />
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={`/assets/icon_${icon}.svg`} 
            alt={icon} 
            className="w-6 h-6 hidden" 
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <h3 className="font-headline-sm text-headline-sm text-primary">{title}</h3>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-1">
          {description}
        </p>
        <Link 
          to={`/atividades/${id}`} 
          className="w-full bg-secondary text-white font-label-bold text-label-bold py-3 rounded-lg hover:brightness-90 transition-all flex justify-center items-center gap-2"
        >
          Saiba mais +
        </Link>
      </div>
    </div>
  );
};
