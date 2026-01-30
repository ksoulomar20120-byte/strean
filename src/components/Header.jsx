import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Search, Bell, Menu, User, LogOut, Settings } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import ProfileMenu from '@/components/ProfileMenu';

const Header = ({ onMenuClick }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { signOut } = useAuth();
  const { selectedProfile } = useApp();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-slate-900 to-transparent backdrop-blur-md border-b border-purple-500/20">
      <div className="px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <button
              onClick={onMenuClick}
              className="lg:hidden text-white hover:text-purple-400 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/home" className="flex items-center space-x-2 group">
              <Film className="w-8 h-8 text-purple-500 group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                StreamFlix
              </span>
            </Link>

            <nav className="hidden lg:flex items-center space-x-6">
              <Link to="/home" className="text-white hover:text-purple-400 transition-colors font-medium">
                Home
              </Link>
              <Link to="/browse" className="text-white hover:text-purple-400 transition-colors font-medium">
                Browse
              </Link>
              <Link to="/my-list" className="text-white hover:text-purple-400 transition-colors font-medium">
                My List
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <motion.div
                initial={false}
                animate={{ width: searchOpen ? '300px' : '40px' }}
                className="relative"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => {
                    if (!searchQuery) setSearchOpen(false);
                  }}
                  placeholder="Search..."
                  className="w-full h-10 pl-10 pr-4 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </motion.div>
            </form>

            <button className="text-white hover:text-purple-400 transition-colors relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center">
                3
              </span>
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: selectedProfile?.avatar_color || '#8B5CF6' }}
                >
                  {selectedProfile?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              </button>

              {profileMenuOpen && (
                <ProfileMenu
                  onClose={() => setProfileMenuOpen(false)}
                  onLogout={handleLogout}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;