import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, ArrowLeft, Star, Clock, Calendar } from 'lucide-react';
import { dbHelpers } from '@/lib/supabase';
import VideoPlayer from '@/components/VideoPlayer';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const MovieDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      const { data, error } = await dbHelpers.getMovieById(id);
      if (error) {
        toast({ title: "Error", description: "Could not load movie details", variant: "destructive" });
        navigate('/');
      } else {
        setMovie(data);
      }
      setLoading(false);
    };
    fetchMovie();
  }, [id, navigate, toast]);

  const handleAddToWatchlist = async () => {
    await dbHelpers.addToWatchlist('user-id', movie.id, 'movie', movie);
    toast({ title: "Success", description: "Added to watchlist" });
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">Loading...</div>;
  if (!movie) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Backdrop */}
      <div className="relative h-[60vh] md:h-[80vh] w-full">
        <div className="absolute inset-0">
          <img 
            src={movie.backdrop_url} 
            alt={movie.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent" />
        </div>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-20 left-4 md:left-8 z-20 p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur text-white transition-all"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        {/* Content Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-12 flex flex-col md:flex-row gap-8 items-end">
          <motion.img 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            src={movie.poster_url} 
            alt={movie.title}
            className="hidden md:block w-64 rounded-lg shadow-2xl border-2 border-white/10"
          />
          
          <div className="flex-1 space-y-4 max-w-3xl mb-8">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg"
            >
              {movie.title}
            </motion.h1>

            <div className="flex items-center flex-wrap gap-4 text-sm md:text-base text-gray-300">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-semibold">{movie.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{movie.release_year}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{movie.duration}</span>
              </div>
              {movie.genres?.map(g => (
                <span key={g} className="px-2 py-1 bg-white/10 rounded-full text-xs border border-white/20">
                  {g}
                </span>
              ))}
            </div>

            <p className="text-lg text-gray-200 line-clamp-3 md:line-clamp-none leading-relaxed drop-shadow-md">
              {movie.description}
            </p>

            <div className="flex gap-4 pt-4">
              <Button 
                onClick={() => setIsPlaying(true)}
                className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg rounded-full font-bold flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-current" />
                Play Movie
              </Button>
              <Button 
                onClick={handleAddToWatchlist}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Watchlist
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Overlay */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <div className="w-full h-full relative">
            <button 
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 z-50 text-white/50 hover:text-white p-2"
            >
              <ArrowLeft className="w-8 h-8" />
            </button>
            <VideoPlayer 
              src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              poster={movie.backdrop_url}
              title={movie.title}
              className="w-full h-full"
            />
          </div>
        </div>
      )}

      {/* Cast & Details Section */}
      <div className="px-4 md:px-12 py-12 max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Cast</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
           {/* Mock Cast */}
           {['Lead Actor', 'Co-Star', 'Villain', 'Best Friend'].map((actor, i) => (
             <div key={i} className="bg-slate-900 rounded-lg p-3 hover:bg-slate-800 transition-colors">
               <div className="w-full aspect-square bg-slate-800 rounded mb-2 overflow-hidden">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${actor}`} alt={actor} />
               </div>
               <p className="font-medium text-white">{actor}</p>
               <p className="text-sm text-gray-400">Character Name</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;