import React, { useState, useEffect } from 'react';
import { AnimeCard } from './AnimeCard';
import { AnimeDetailModal } from './AnimeDetailModal';
import { AnimeService } from '../services/animeService';
import { Anime } from '../types/anime';
import { Loader2, AlertCircle } from 'lucide-react';

interface TrendingSectionProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export const TrendingSection: React.FC<TrendingSectionProps> = ({ 
  favorites, 
  onToggleFavorite 
}) => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  const filters = ['All', 'TV', 'Movie', 'OVA', 'Special'];

  useEffect(() => {
    fetchTopAnime();
  }, []);

  const fetchTopAnime = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await AnimeService.getTopAnime(25);
      setAnimeList(data);
    } catch (err) {
      setError('Failed to fetch anime data. Please try again later.');
      console.error('Error fetching anime:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (anime: Anime) => {
    setSelectedAnime(anime);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedAnime(null);
  };

  const filteredAnime = animeList.filter(anime => {
    if (activeFilter === 'All') return true;
    return anime.type === activeFilter;
  });

  if (loading) {
    return (
      <section className="mb-16">
        <div className="flex justify-center items-center py-16">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-purple-500 mx-auto mb-4" />
            <p className="text-xl text-gray-300">Loading amazing anime...</p>
            <p className="text-sm text-gray-500 mt-2">Fetching data from MyAnimeList</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mb-16">
        <div className="flex justify-center items-center py-16">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-xl text-gray-300 mb-4">{error}</p>
            <button
              onClick={fetchTopAnime}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="mb-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h2 className="text-3xl font-bold">🔥 Top Anime</h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1 rounded-md transition ${
                  activeFilter === filter
                    ? 'bg-purple-900/50 text-purple-300 hover:bg-purple-800/50'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredAnime.map((anime) => (
            <AnimeCard
              key={anime.mal_id}
              anime={anime}
              isFavorite={favorites.includes(anime.mal_id)}
              onToggleFavorite={() => onToggleFavorite(anime.mal_id)}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {filteredAnime.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400">No anime found for the selected filter.</p>
          </div>
        )}
      </section>

      <AnimeDetailModal
        anime={selectedAnime}
        isOpen={isDetailModalOpen}
        onClose={handleCloseDetailModal}
        isFavorite={selectedAnime ? favorites.includes(selectedAnime.mal_id) : false}
        onToggleFavorite={() => {
          if (selectedAnime) {
            onToggleFavorite(selectedAnime.mal_id);
          }
        }}
      />
    </>
  );
};