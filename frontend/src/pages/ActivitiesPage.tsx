import React, { useEffect, useState } from 'react';
import { AdventureCard } from '../components/ui/AdventureCard';

interface Activity {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  icon: string;
}

export const ActivitiesPage: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch('http://localhost:3000/activities');
        const data = await response.json();
        setActivities(data);
      } catch (error) {
        console.error('Failed to fetch activities', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  return (
    <div className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-stack-lg py-stack-md">
      {/* Page Header */}
      <div className="mb-stack-lg text-center max-w-3xl mx-auto">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">Escolha Sua Aventura</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Experiências radicais com máxima segurança. Encontre a atividade perfeita para o seu nível de adrenalina na RioMonte.</p>
      </div>

      {/* Activities Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-outline rounded-none md:rounded-[24px] overflow-hidden">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-surface-container-low h-[400px] animate-pulse flex flex-col border border-outline/20">
              <div className="h-64 bg-surface-container-highest w-full"></div>
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div className="h-8 bg-surface-container-highest rounded w-1/3"></div>
                <div className="h-4 bg-surface-container-highest rounded w-full"></div>
                <div className="h-4 bg-surface-container-highest rounded w-5/6"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 md:border-2 md:border-outline md:rounded-[24px] overflow-hidden gap-stack-md md:gap-0">
          {activities.map((activity, index) => {
            // Mapping icons based on title for now
            let icon = 'hiking';
            if (activity.title.toLowerCase().includes('rafting')) icon = 'kayaking';
            if (activity.title.toLowerCase().includes('escalada')) icon = 'downhill_skiing'; // placeholder for climbing
            if (activity.title.toLowerCase().includes('montanhismo')) icon = 'landscape';
            
            return (
              <div key={activity.id} className={`md:border-b ${index % 2 === 0 ? 'md:border-r' : ''} border-outline/30`}>
                <AdventureCard
                  id={activity.id}
                  title={activity.title}
                  description={activity.description}
                  imageUrl={activity.imageUrl}
                  imageAlt={activity.title}
                  difficulty={activity.difficulty}
                  icon={icon}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
