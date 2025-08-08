import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrendingSection } from './components/TrendingSection';
import { AuthModal } from './components/AuthModal';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('trending');
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; type: 'login' | 'register' }>({
    isOpen: false,
    type: 'login'
  });
  const [user, setUser] = useState<{ username: string; avatar: string } | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const showAuthModal = (type: 'login' | 'register') => {
    setAuthModal({ isOpen: true, type });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, type: 'login' });
  };

  const handleLogin = (username: string) => {
    setUser({ username, avatar: 'https://placehold.co/40x40' });
    closeAuthModal();
  };

  const handleLogout = () => {
    setUser(null);
    setFavorites([]);
  };

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="gradient-bg min-h-screen">
      <div className="container mx-auto px-4 pt-4 pb-12 max-w-7xl">
        <Header 
          user={user}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onShowAuth={showAuthModal}
          onLogout={handleLogout}
        />
        
        <main className="mt-8">
          <HeroSection onShowAuth={showAuthModal} />
          
          {activeTab === 'trending' && (
            <TrendingSection 
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
          
          {activeTab === 'popularity' && (
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold mb-4">🗺️ Popularity Map</h2>
              <p className="text-gray-400">Coming Soon - Interactive anime popularity map</p>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold mb-4">📝 Reviews</h2>
              <p className="text-gray-400">Coming Soon - Community reviews and ratings</p>
            </div>
          )}
          
          {activeTab === 'watchlist' && (
            <div className="text-center py-16">
              <h2 className="text-3xl font-bold mb-4">📺 My Watchlist</h2>
              <p className="text-gray-400">
                {user ? 'Your personal watchlist will appear here' : 'Please login to view your watchlist'}
              </p>
            </div>
          )}
        </main>
      </div>

      <AuthModal 
        isOpen={authModal.isOpen}
        type={authModal.type}
        onClose={closeAuthModal}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;