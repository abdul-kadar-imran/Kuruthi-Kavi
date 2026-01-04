

import React from 'react';
import { Poem } from '../types';
import { PoemCard } from '../components/PoemCard';

interface PoemFeedProps {
  initialPoems: Poem[];
  title: string;
  subtitle: string;
  isTamil?: boolean; // Prop to detect if this is a Tamil page for font styling
}

export const PoemFeed: React.FC<PoemFeedProps> = ({ initialPoems, title, subtitle, isTamil }) => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className={`text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 ${isTamil ? 'font-tamil' : ''}`}>
          {title}
        </h1>
        <p className={`text-gray-500 dark:text-gray-400 text-lg ${isTamil ? 'font-tamil' : ''}`}>
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {initialPoems.map((poem) => (
          <PoemCard key={poem.id} poem={poem} />
        ))}
      </div>
      
      <div className="py-12 text-center">
        <p className="text-gray-400 text-sm">~ End of Collection ~</p>
      </div>
    </div>
  );
};