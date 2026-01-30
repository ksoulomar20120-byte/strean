import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Plus, ArrowLeft, Star, Clock } from 'lucide-react';
import { dbHelpers } from '@/lib/supabase';
import VideoPlayer from '@/components/VideoPlayer';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SeriesDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [series, setSeries] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeEpisode, setActiveEpisode] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState("1");

  useEffect(() => {
    const fetchData = async () => {
      const seriesData = await dbHelpers.getSeriesById(id);
      const epsData = await dbHelpers.getEpisodes(id, 'series');
      
      if (seriesData.error) {
        navigate('/');
        return;
      }
      
      setSeries(seriesData.data);
      setEpisodes(epsData.data || []);
      setLoading(false);
    };
    fetchData();
  }, [id, navigate]);

  const filteredEpisodes = episodes.filter(ep => ep.season_number.toString() === selectedSeason);

  if (loading || !series) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0">
          <img src={series.backdrop_url} alt={series.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>
        
        <button onClick={() => navigate(-1)} className="absolute top-20 left-8 z-20 p-2 rounded-full bg-black/40 text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-end">
           <img src={series.poster_url} className="hidden md:block w-48 rounded-lg shadow-2xl" alt="Poster" />
           <div className="flex-1 space-y-4 mb-8">
             <h1 className="text-5xl font-bold">{series.title}</h1>
             <div className="flex gap-4 text-sm text-gray-300">
               <div className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-current"/> {series.rating}</div>
               {series.genres?.map(g => <span key={g} className="px-2 py-1 bg-white/10 rounded">{g}</span>)}
             </div>
             <p className="max-w-2xl text-gray-200">{series.description}</p>
             <div className="flex gap-4">
                <Button onClick={() => setActiveEpisode(episodes[0])} className="bg-white text-black rounded-full px-8">
                  <Play className="w-4 h-4 mr-2" /> Start Watching
                </Button>
                <Button variant="outline" className="border-white/30 text-white rounded-full">
                  <Plus className="w-4 h-4 mr-2" /> Watchlist
                </Button>
             </div>
           </div>
        </div>
      </div>

      {activeEpisode && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
          <div className="flex justify-between items-center p-4 bg-slate-900">
            <h3 className="text-white font-medium">Playing: S{activeEpisode.season_number} E{activeEpisode.episode_number} - {activeEpisode.title}</h3>
            <button onClick={() => setActiveEpisode(null)} className="text-white hover:text-red-500">Close</button>
          </div>
          <div className="flex-1">
             <VideoPlayer 
               src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
               poster={activeEpisode.thumbnail_url}
               title={activeEpisode.title}
               className="w-full h-full"
             />
          </div>
        </div>
      )}

      <div className="px-8 md:px-12 py-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Episodes</h2>
          <Select value={selectedSeason} onValueChange={setSelectedSeason}>
            <SelectTrigger className="w-[180px] bg-slate-900 border-slate-700 text-white">
              <SelectValue placeholder="Select Season" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-slate-700 text-white">
              {Array.from({ length: series.seasons || 1 }).map((_, i) => (
                <SelectItem key={i + 1} value={(i + 1).toString()}>Season {i + 1}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {filteredEpisodes.map((ep) => (
            <motion.div 
              key={ep.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
              onClick={() => setActiveEpisode(ep)}
            >
              <div className="relative w-40 aspect-video rounded overflow-hidden flex-shrink-0">
                <img src={ep.thumbnail_url} alt={ep.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                  <Play className="w-8 h-8 text-white fill-current" />
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start">
                   <h3 className="font-semibold text-lg group-hover:text-purple-400 transition-colors">
                     {ep.episode_number}. {ep.title}
                   </h3>
                   <span className="text-sm text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {ep.duration}</span>
                </div>
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">{ep.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeriesDetailPage;