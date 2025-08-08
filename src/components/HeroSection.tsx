import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onShowAuth: (type: 'register') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShowAuth }) => {
  return (
    <section className="mb-12 relative overflow-hidden rounded-xl">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"></div>
      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Discover Your Next Favorite Anime
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Join thousands of anime fans discussing, reviewing, and tracking the hottest shows
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-2 px-6 py-3 rounded-lg btn-primary text-lg font-semibold">
            <Sparkles size={20} />
            Explore Now
          </button>
          <button 
            onClick={() => onShowAuth('register')}
            className="px-6 py-3 rounded-lg bg-transparent border-2 border-purple-500 text-purple-500 hover:bg-purple-500/10 text-lg font-semibold transition"
          >
            Join Community
          </button>
        </div>
      </div>
      <img 
        src="https://images.pexels.com/photos/1002638/pexels-photo-1002638.jpeg?auto=compress&cs=tinysrgb&w=1600&h=600&fit=crop" 
        alt="Hero banner" 
        className="absolute inset-0 w-full h-full object-cover -z-10 opacity-30"
      />
    </section>
  );
};