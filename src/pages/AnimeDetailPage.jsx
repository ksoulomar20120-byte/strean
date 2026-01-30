import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, ArrowLeft, Star, Clock } from 'lucide-react';
import { dbHelpers } from '@/lib/supabase';
import VideoPlayer from '@/components/VideoPlayer';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const AnimeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [anime, setAnime] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeEpisode, setActiveEpisode] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const animeData = await dbHelpers.getAnimeById(id);
      const epsData = await dbHelpers.getEpisodes(id, 'anime');
      if (animeData.error) { navigate('/'); return; }
      setAnime(animeData.data);
      setEpisodes(epsData.data || []);
      setLoading(false);
    };
    fetchData();
  }, [id, navigate]);

  if (loading || !anime) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20 font-sans">
      <div className="relative h-[50vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center blur-sm scale-110 opacity-50" style={{ backgroundImage: `url(${anime.backdrop_url})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
        
        <div className="absolute bottom-0 left-0 p-8 flex gap-6 items-end z-10 w-full max-w-6xl mx-auto">
          <img src={anime.poster_url} className="w-40 rounded-lg shadow-2xl border-2 border-purple-500/30" alt="Poster" />
          <div className="mb-4">
            <h1 className="text-4xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">{anime.title}</h1>
            <div className="flex gap-3 mt-2 text-sm font-medium">
              <span className="text-yellow-400 flex items-center gap-1"><Star className="w-4 h-4 fill-current"/> {anime.rating}</span>
              <span className="text-purple-300">{anime.episode_count} Episodes</span>
              {anime.genres?.map(g => <span key={g} className="px-2 bg-purple-900/50 rounded border border-purple-500/30">{g}</span>)}
            </div>
            <div className="flex gap-4 mt-6">
               <Button onClick={() => setActiveEpisode(episodes[0])} className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 shadow-lg shadow-purple-900/20">
                 <Play className="w-4 h-4 mr-2 fill-current" /> Watch Now
               </Button>
               <Button variant="outline" className="border-purple-500/50 text-purple-200 hover:bg-purple-900/20 rounded-full">
                 <Plus className="w-4 h-4 mr-2" /> Add to List
               </Button>
            </div>
          </div>
        </div>
        <button onClick={() => navigate(-1)} className="absolute top-20 left-8 z-20 p-2 rounded-full bg-black/40 text-white hover:bg-purple-900/40"><ArrowLeft className="w-6 h-6" /></button>
      </div>

      {activeEpisode && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col animate-in fade-in duration-300">
          <div className="absolute top-4 right-4 z-50">
             <button onClick={() => setActiveEpisode(null)} className="text-white bg-red-600/80 hover:bg-red-600 px-4 py-2 rounded">Close Player</button>
          </div>
          <VideoPlayer 
            src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            poster={activeEpisode.thumbnail_url}
            title={`${activeEpisode.episode_number}. ${activeEpisode.title}`}
            className="w-full h-full"
          />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-8 py-8">
        <h2 className="text-2xl font-bold mb-6 border-l-4 border-purple-500 pl-4">Episodes</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {episodes.map((ep) => (
            <motion.div 
              key={ep.id}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all cursor-pointer group"
              onClick={() => setActiveEpisode(ep)}
            >
              <div className="relative aspect-video">
                <img src={ep.thumbnail_url} alt={ep.title} className="w-full h-full object-cover" />
                <span className="absolute bottom-2 right-2 bg-black/80 px-1 text-xs rounded text-white">{ep.duration}</span>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                   <Play className="w-8 h-8 text-white fill-current" />
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-bold text-purple-100 truncate">Ep {ep.episode_number}: {ep.title}</h4>
                <p className="text-xs text-gray-400 line-clamp-2 mt-1">{ep.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnimeDetailPage;