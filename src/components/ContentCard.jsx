import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, Check, Star } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { dbHelpers } from '@/lib/supabase';

const ContentCard = ({ item, showProgress = false }) => {
  const [isInList, setIsInList] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAddToList = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Optimistic UI update
    const newState = !isInList;
    setIsInList(newState);

    if (newState) {
      await dbHelpers.addToWatchlist('user-id', item.id, item.type, item);
      toast({ title: "Added to My List" });
    } else {
      // Logic for removing would go here
      toast({ title: "Removed from My List" });
    }
  };

  const getDetailPath = () => {
    switch (item.type) {
      case 'movie': return `/movie/${item.id}`;
      case 'series': return `/series/${item.id}`;
      case 'anime': return `/anime/${item.id}`;
      default: return `/movie/${item.id}`;
    }
  };

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(getDetailPath());
  };

  return (
    <Link to={getDetailPath()}>
      <motion.div
        whileHover={{ scale: 1.05, zIndex: 10 }}
        className="w-48 md:w-56 group cursor-pointer relative"
      >
        <div className="relative overflow-hidden rounded-lg shadow-lg">
          <img
            src={item.poster_url}
            alt={item.title}
            className="w-full aspect-[2/3] object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={handlePlayClick}
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Play className="w-5 h-5 fill-current" />
                </button>
                
                <button
                  onClick={handleAddToList}
                  className="w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center hover:scale-110 transition-transform"
                >
                  {isInList ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {showProgress && item.progress && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
              <div
                className="h-full bg-purple-600"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          )}
        </div>

        <div className="mt-2">
          <h3 className="text-white font-medium text-sm line-clamp-1">{item.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-gray-400 text-sm">{item.rating}</span>
            </div>
            <span className="text-gray-500 text-xs">•</span>
            <span className="text-gray-400 text-xs capitalize">{item.type}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ContentCard;