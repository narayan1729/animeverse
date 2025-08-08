import React, { useState } from 'react';
import { X, Play, Heart, Star, Calendar, Clock, Users, Trophy, ExternalLink } from 'lucide-react';
import { Anime } from '../types/anime';

interface AnimeDetailModalProps {
  anime: Anime | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const AnimeDetailModal: React.FC<AnimeDetailModalProps> = ({
  anime,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [imageError, setImageError] = useState(false);

  if (!isOpen || !anime) return null;

  const renderStars = (score: number | null) => {
    if (!score) return <span className="text-gray-500">No rating</span>;
    
    const rating = score / 2;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} size={16} className="fill-current text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" size={16} className="fill-current text-yellow-400 opacity-50" />);
    }
    
    const remaining = 5 - Math.ceil(rating);
    for (let i = 0; i < remaining; i++) {
      stars.push(<Star key={`empty-${i}`} size={16} className="text-gray-600" />);
    }

    return (
      <div className="flex items-center gap-1">
        <div className="flex">{stars}</div>
        <span className="text-lg font-semibold ml-2">{score.toFixed(1)}/10</span>
      </div>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Unknown';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'currently airing':
        return 'text-green-400 bg-green-400/20';
      case 'finished airing':
        return 'text-blue-400 bg-blue-400/20';
      case 'not yet aired':
        return 'text-yellow-400 bg-yellow-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent z-10"></div>
          <img 
            src={imageError ? 'https://placehold.co/1200x400/1a1a2e/ffffff?text=No+Image' : anime.images.jpg.large_image_url}
            alt={anime.title}
            className="w-full h-64 object-cover"
            onError={() => setImageError(true)}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition"
          >
            <X size={24} />
          </button>
          
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="flex items-end gap-4">
              <img 
                src={imageError ? 'https://placehold.co/200x300/1a1a2e/ffffff?text=No+Image' : anime.images.jpg.large_image_url}
                alt={anime.title}
                className="w-32 h-48 object-cover rounded-lg shadow-lg"
                onError={() => setImageError(true)}
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{anime.title}</h1>
                {anime.title_english && anime.title_english !== anime.title && (
                  <p className="text-xl text-gray-300 mb-2">{anime.title_english}</p>
                )}
                <div className="flex items-center gap-4 mb-2">
                  {renderStars(anime.score)}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(anime.status)}`}>
                    {anime.status}
                  </span>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={onToggleFavorite}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                      isFavorite 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                    }`}
                  >
                    <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
                    {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                  </button>
                  {anime.trailer.youtube_id && (
                    <button
                      onClick={() => window.open(anime.trailer.url!, '_blank')}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
                    >
                      <Play size={18} />
                      Watch Trailer
                    </button>
                  )}
                  <button
                    onClick={() => window.open(anime.url, '_blank')}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
                  >
                    <ExternalLink size={18} />
                    MyAnimeList
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-gray-700">
            {['overview', 'details', 'staff'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 px-1 capitalize transition ${
                  activeTab === tab
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Synopsis */}
              <div>
                <h3 className="text-xl font-bold mb-3">Synopsis</h3>
                <p className="text-gray-300 leading-relaxed">
                  {anime.synopsis || 'No synopsis available.'}
                </p>
              </div>

              {/* Genres */}
              <div>
                <h3 className="text-xl font-bold mb-3">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre) => (
                    <span
                      key={genre.mal_id}
                      className="px-3 py-1 bg-purple-800/50 text-purple-200 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{anime.rank || 'N/A'}</div>
                  <div className="text-sm text-gray-400">Rank</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{anime.members.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Members</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{anime.favorites.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Favorites</div>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                  <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold">{anime.scored_by?.toLocaleString() || 'N/A'}</div>
                  <div className="text-sm text-gray-400">Scored By</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="font-semibold">Aired</div>
                      <div className="text-gray-400">{anime.aired.string}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <div>
                      <div className="font-semibold">Duration</div>
                      <div className="text-gray-400">{anime.duration}</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Type</div>
                    <div className="text-gray-400">{anime.type}</div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Episodes</div>
                    <div className="text-gray-400">{anime.episodes || 'Unknown'}</div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Source</div>
                    <div className="text-gray-400">{anime.source}</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="font-semibold mb-1">Rating</div>
                    <div className="text-gray-400">{anime.rating}</div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Season</div>
                    <div className="text-gray-400">
                      {anime.season && anime.year ? `${anime.season} ${anime.year}` : 'Unknown'}
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Broadcast</div>
                    <div className="text-gray-400">{anime.broadcast.string || 'Unknown'}</div>
                  </div>

                  <div>
                    <div className="font-semibold mb-1">Popularity</div>
                    <div className="text-gray-400">#{anime.popularity}</div>
                  </div>
                </div>
              </div>

              {/* Alternative Titles */}
              <div>
                <h3 className="text-xl font-bold mb-3">Alternative Titles</h3>
                <div className="space-y-2">
                  {anime.titles.map((title, index) => (
                    <div key={index} className="flex gap-4">
                      <span className="font-semibold text-gray-400 w-20">{title.type}:</span>
                      <span>{title.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'staff' && (
            <div className="space-y-6">
              {/* Studios */}
              {anime.studios.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-3">Studios</h3>
                  <div className="flex flex-wrap gap-2">
                    {anime.studios.map((studio) => (
                      <a
                        key={studio.mal_id}
                        href={studio.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-blue-800/50 text-blue-200 rounded-full text-sm hover:bg-blue-700/50 transition"
                      >
                        {studio.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Producers */}
              {anime.producers.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-3">Producers</h3>
                  <div className="flex flex-wrap gap-2">
                    {anime.producers.map((producer) => (
                      <a
                        key={producer.mal_id}
                        href={producer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-green-800/50 text-green-200 rounded-full text-sm hover:bg-green-700/50 transition"
                      >
                        {producer.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Licensors */}
              {anime.licensors.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-3">Licensors</h3>
                  <div className="flex flex-wrap gap-2">
                    {anime.licensors.map((licensor) => (
                      <a
                        key={licensor.mal_id}
                        href={licensor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-purple-800/50 text-purple-200 rounded-full text-sm hover:bg-purple-700/50 transition"
                      >
                        {licensor.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Background */}
              {anime.background && (
                <div>
                  <h3 className="text-xl font-bold mb-3">Background</h3>
                  <p className="text-gray-300 leading-relaxed">{anime.background}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};