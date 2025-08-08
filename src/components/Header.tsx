import React, { useState } from 'react';
import { Menu, X, LogOut, User } from 'lucide-react';

interface User {
  username: string;
  avatar: string;
}

interface HeaderProps {
  user: User | null;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onShowAuth: (type: 'login' | 'register') => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  user, 
  activeTab, 
  onTabChange, 
  onShowAuth, 
  onLogout 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'trending', label: 'Trending' },
    { id: 'popularity', label: 'Popularity Map' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'watchlist', label: 'My Watchlist' }
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="flex items-center justify-between py-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <img 
            src="https://placehold.co/50x50" 
            alt="AnimeVerse logo" 
            className="w-10 h-10 rounded-full"
          />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            AnimeVerse
          </h1>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`transition ${
                activeTab === item.id 
                  ? 'text-white tab-active' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        
        {/* Auth Buttons / User Profile */}
        {user ? (
          <div className="flex items-center space-x-2">
            <img 
              src={user.avatar} 
              alt="User profile" 
              className="w-10 h-10 rounded-full border-2 border-purple-500"
            />
            <span className="text-white font-medium hidden sm:inline">{user.username}</span>
            <button 
              onClick={onLogout}
              className="ml-2 text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-800 transition"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <div className="hidden md:flex space-x-4">
            <button 
              onClick={() => onShowAuth('login')}
              className="px-4 py-2 rounded-md btn-primary text-white font-medium"
            >
              Login
            </button>
            <button 
              onClick={() => onShowAuth('register')}
              className="px-4 py-2 rounded-md btn-secondary text-white font-medium"
            >
              Register
            </button>
          </div>
        )}
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-white p-2"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden py-4 border-b border-gray-700 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`text-left transition ${
                  activeTab === item.id 
                    ? 'text-white font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {!user && (
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-700">
                <button 
                  onClick={() => {
                    onShowAuth('login');
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 rounded-md btn-primary text-white font-medium text-center"
                >
                  Login
                </button>
                <button 
                  onClick={() => {
                    onShowAuth('register');
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 rounded-md btn-secondary text-white font-medium text-center"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};