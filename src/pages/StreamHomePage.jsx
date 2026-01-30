import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Play, Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContentCarousel from '@/components/ContentCarousel';
import { useToast } from '@/components/ui/use-toast';
import { dbHelpers } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';

const StreamHomePage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [content, setContent] = useState({
    trending: [],
    movies: [],
    series: [],
    anime: [],
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Parallel fetching for performance
      const [moviesRes, seriesRes, animeRes] = await Promise.all([
        dbHelpers.getMovies(),
        dbHelpers.getSeries(),
        dbHelpers.getAnime()
      ]);

      if (moviesRes.error || seriesRes.error || animeRes.error) {
        throw new Error("Failed to load some content");
      }

      // Populate trending with a mix for now
      const allContent = [...(moviesRes.data || []), ...(seriesRes.data || []), ...(animeRes.data || [])];
      const trending = allContent.sort(() => 0.5 - Math.random()).slice(0, 5);

      setContent({
        trending: trending,
        movies: moviesRes.data || [],
        series: seriesRes.data || [],
        anime: animeRes.data || []
      });
    } catch (err) {
      console.error(err);
      setError("Failed to load content. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePlayHero = () => {
    if (content.trending.length > 0) {
      const item = content.trending[0];
      navigate(`/${item.type}/${item.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
           <p className="text-white">Loading your library...</p>
        </div>
      </div>
    );
  }

  if (error) {
     return (
       <div className="min-h-screen bg-slate-950 flex items-center justify-center">
         <div className="text-center text-white">
           <p className="text-xl mb-4 text-red-400">{error}</p>
           <Button onClick={fetchData} variant="outline" className="text-black border-white bg-white hover:bg-gray-200">
             <RefreshCw className="mr-2 h-4 w-4"/> Retry
           </Button>
         </div>
       </div>
     );
  }

  const heroItem = content.trending[0];

  return (
    <>
      <Helmet>
        <title>Home - StreamFlix</title>
        <meta name="description" content="Watch unlimited movies, series, and anime on StreamFlix." />
      </Helmet>

      <div className="pb-20 bg-slate-950 min-h-screen">
        {/* Hero Section */}
        {heroItem && (
          <div className="relative h-screen max-h-[800px]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-all duration-700"
              style={{
                backgroundImage: `url(${heroItem.backdrop_url})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
            </div>

            <div className="relative h-full flex items-center px-4 lg:px-16 pt-20">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                <span className="inline-block px-3 py-1 mb-4 bg-purple-600 text-white text-xs font-bold rounded uppercase tracking-wider">
                  #{heroItem.type}
                </span>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl leading-tight">
                  {heroItem.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-8 drop-shadow-lg line-clamp-3">
                  {heroItem.description}
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={handlePlayHero}
                    className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg font-semibold rounded-lg flex items-center gap-2 transform hover:scale-105 transition-all shadow-2xl"
                  >
                    <Play className="w-6 h-6 fill-current" />
                    Play Now
                  </Button>
                  <Button
                    className="bg-slate-800/80 hover:bg-slate-700/80 text-white px-8 py-6 text-lg font-semibold rounded-lg flex items-center gap-2 transform hover:scale-105 transition-all backdrop-blur-sm border border-white/20"
                  >
                    <Plus className="w-6 h-6" />
                    My List
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Content Carousels */}
        <div className="space-y-12 px-4 lg:px-16 -mt-20 relative z-10">
          <ContentCarousel title="Popular Movies" items={content.movies} />
          <ContentCarousel title="Binge-worthy Series" items={content.series} />
          <ContentCarousel title="Anime Hits" items={content.anime} />
        </div>
      </div>
    </>
  );
};

export default StreamHomePage;