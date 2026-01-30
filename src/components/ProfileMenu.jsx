import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LogOut } from 'lucide-react';

const ProfileMenu = ({ onClose, onLogout }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        ref={menuRef}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute right-0 top-full mt-2 w-56 bg-slate-800 rounded-lg shadow-2xl border border-purple-500/20 overflow-hidden z-50"
      >
        <Link
          to="/profiles"
          onClick={onClose}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-700 transition-colors text-white"
        >
          <User className="w-5 h-5" />
          <span>Switch Profile</span>
        </Link>

        <Link
          to="/settings"
          onClick={onClose}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-700 transition-colors text-white"
        >
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>

        <button
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="flex items-center space-x-3 px-4 py-3 hover:bg-slate-700 transition-colors text-white w-full text-left border-t border-slate-700"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProfileMenu;