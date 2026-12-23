import { useRef } from 'react';
import { HeroBanner } from '../components/dashboard/HeroBanner.jsx';
import { FeatureCard } from '../components/dashboard/FeatureCard.jsx';
import { RecentActivity } from '../components/dashboard/RecentActivity.jsx';
import { FEATURES } from '../data/features.js';

export function OverviewPage() {
  const featuresRef = useRef(null);

  const handleExploreClick = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <HeroBanner onExploreClick={handleExploreClick} />

      <section ref={featuresRef} className="space-y-4 scroll-mt-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-app-primary">AI Study Tools</h2>
            <p className="text-sm text-app-secondary mt-0.5">
              Choose a workspace to transform your study material.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </section>

      <RecentActivity />
    </div>
  );
}
