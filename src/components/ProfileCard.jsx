import React from 'react';
import { motion } from 'framer-motion';
import { Baby } from 'lucide-react';
import { cn } from '@/lib/utils';

const ProfileCard = ({ profile, onClick, className }) => {
  // Guard clause for missing profile data
  if (!profile || !profile.name) {
    return null;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "w-full aspect-square rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-transparent hover:border-purple-500 transition-all shadow-lg hover:shadow-purple-500/50 flex flex-col items-center justify-center gap-3 p-4 relative overflow-hidden group",
        className
      )}
    >
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg group-hover:scale-110 transition-transform select-none"
        style={{ backgroundColor: profile.avatar_color || '#8B5CF6' }}
      >
        {profile.name.charAt(0).toUpperCase()}
      </div>
      
      <span className="text-white font-medium text-center line-clamp-1 break-all px-2">
        {profile.name}
      </span>

      {profile.is_child && (
        <div className="absolute top-2 right-2 bg-yellow-500 text-slate-900 rounded-full p-1" title="Child Profile">
          <Baby className="w-4 h-4" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.button>
  );
};

export default ProfileCard;