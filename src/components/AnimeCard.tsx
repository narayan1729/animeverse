import React, { useState } from 'react';
import { Heart, Play, Star } from 'lucide-react';
import { Anime } from '../types/anime';

interface AnimeCardProps {
  anime: Anime;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onViewDetails: (anime: Anime) => void;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ 
  anime, 
  isFavorite, 
  onToggleFavorite,
  onViewDetails
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAnimating(true);
    onToggleFavorite();
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleCardClick = () => {
    onViewDetails(anime);
  };

  const renderStars = (score: number | null) => {
    if (!score) return <span className="text-gray-500">No rating</span>;
    
    const rating = score / 2; // Convert 10-point scale to 5-point scale
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={12} className="fill-current text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" size={12} className="fill-current text-yellow-400 opacity-50" />);
    }
    
    const remaining = 5 - Math.ceil(rating);
    for (let i = 0; i < remaining; i++) {
      stars.push(<Star key={`empty-${i}`} size={12} className="text-gray-600" />);
    }

    return (
      <div className="flex items-center gap-1">
        <div className="flex">{stars}</div>
        <span className="text-sm text-gray-400 ml-1">{score.toFixed(1)}</span>
      </div>
    );
  };

  const getGenreColor = (genre: string) => {
    const colorMap: { [key: string]: string } = {
      'Action': 'bg-red-800/50',
      'Adventure': 'bg-green-800/50',
      'Comedy': 'bg-yellow-800/50',
      'Drama': 'bg-gray-800/50',
      'Fantasy': 'bg-purple-800/50',
      'Horror': 'bg-black/50',
      'Mystery': 'bg-indigo-800/50',
      'Romance': 'bg-pink-800/50',
      'Sci-Fi': 'bg-blue-800/50',
      'Slice of Life': 'bg-orange-800/50',
      'Sports': 'bg-teal-800/50',
      'Supernatural': 'bg-violet-800/50',
      'Thriller': 'bg-red-900/50'
    };
    return colorMap[genre] || 'bg-gray-800/50';
  };

  const getStatusBadge = () => {
    if (anime.airing) {
      return (
        <div className="absolute bottom-2 left-2 bg-green-600/90 rounded-md px-2 py-1 text-xs font-semibold text-white flex items-center gap-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          Airing
        </div>
      );
    } else if (anime.episodes) {
      return (
        <div className="absolute bottom-2 left-2 bg-black/70 rounded-md px-2 py-1 text-xs font-semibold text-white">
          {anime.episodes} EP
        </div>
      );
    } else {
      return (
        <div className="absolute bottom-2 left-2 bg-black/70 rounded-md px-2 py-1 text-xs font-semibold text-white">
          {anime.type}
        </div>
      );
    }
  };

  return (
    <div 
      className="anime-card bg-gray-800 rounded-xl overflow-hidden shadow-lg cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative">
        <img 
          src={imageError ? 'https://placehold.co/400x600/1a1a2e/ffffff?text=No+Image' : anime.images.jpg.large_image_url}
          alt={anime.title}
          className="w-full h-64 object-cover"
          onError={() => setImageError(true)}
        />
        
        {/* Favorite Button */}
        <div className="absolute top-2 right-2">
          <button 
            className={`w-10 h-10 rounded-full bg-gray-900/80 flex items-center justify-center transition ${
              isAnimating ? 'heart-beat' : ''
            }`}
            onClick={handleFavoriteClick}
          >
            <Heart 
              size={18} 
              className={`${isFavorite ? 'text-red-500 fill-current' : 'text-white hover:text-red-500'} transition`}
            />
          </button>
        </div>

        {/* Trailer Button */}
        {anime.trailer.youtube_id && (
          <div className="absolute top-2 left-2">
            <button 
              className="w-10 h-10 rounded-full bg-gray-900/80 flex items-center justify-center text-white hover:text-blue-400 transition"
              onClick={(e) => {
                e.stopPropagation();
                window.open(anime.trailer.url!, '_blank');
              }}
            >
              <Play size={16} />
            </button>
          </div>
        )}

        {/* Status Badge */}
        {getStatusBadge()}

        {/* Rank Badge */}
        {anime.rank && (
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-yellow-600/90 rounded-md px-2 py-1 text-xs font-bold text-white">
            #{anime.rank}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 truncate" title={anime.title}>
          {anime.title}
        </h3>
        
        <div className="mb-3">
          {renderStars(anime.score)}
        </div>
        
        <div className="flex flex-wrap gap-1 mb-2">
          {anime.genres.slice(0, 3).map((genre) => (
            <span 
              key={genre.mal_id}
              className={`text-xs px-2 py-1 rounded ${getGenreColor(genre.name)}`}
            >
              {genre.name}
            </span>
          ))}
          {anime.genres.length > 3 && (
            <span className="text-xs px-2 py-1 rounded bg-gray-700 text-gray-300">
              +{anime.genres.length - 3}
            </span>
          )}
        </div>

        <div className="text-xs text-gray-400 space-y-1">
          <div className="flex justify-between">
            <span>Type:</span>
            <span className="font-medium">{anime.type}</span>
          </div>
          {anime.year && (
            <div className="flex justify-between">
              <span>Year:</span>
              <span className="font-medium">{anime.year}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Members:</span>
            <span className="font-medium">{anime.members.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};