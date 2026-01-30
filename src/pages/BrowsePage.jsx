import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import FilterBar from '@/components/FilterBar';
import ContentCard from '@/components/ContentCard';

const BrowsePage = () => {
  const [searchParams] = useSearchParams();
  const [content, setContent] = useState([]);
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'all',
    genre: 'all',
    sort: 'trending',
  });

  useEffect(() => {
    // Mock data - replace with Supabase fetch
    const mockContent = [
      { id: 1, title: 'Epic Adventure', poster_url: 'https://images.unsplash.com/photo-1610616817237-dff4b556cce6', rating: 8.5, type: 'movie', genre: 'Action' },
      { id: 2, title: 'Mystery Night', poster_url: 'https://images.unsplash.com/photo-1548912803-8355e980322d', rating: 9.0, type: 'movie', genre: 'Mystery' },
      { id: 3, title: 'Space Odyssey', poster_url: 'https://images.unsplash.com/photo-1690131053072-b06a6dcba6ff', rating: 8.8, type: 'movie', genre: 'Sci-Fi' },
      { id: 8, title: 'City Chronicles', poster_url: 'https://images.unsplash.com/photo-1587834423307-d4f6d356779a', rating: 8.7, type: 'series', genre: 'Drama' },
      { id: 11, title: 'Dragon Spirit', poster_url: 'https://images.unsplash.com/photo-1574117323765-150fe3d629ec', rating: 9.5, type: 'anime', genre: 'Fantasy' },
    ];

    let filtered = mockContent;
    if (filters.type !== 'all') {
      filtered = filtered.filter(item => item.type === filters.type);
    }
    setContent(filtered);
  }, [filters]);

  return (
    <>
      <Helmet>
        <title>Browse - StreamFlix</title>
        <meta name="description" content="Browse through our extensive collection of movies, series, and anime." />
      </Helmet>

      <div className="min-h-screen px-4 lg:px-16 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Browse</h1>
        
        <FilterBar filters={filters} setFilters={setFilters} />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
          {content.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ContentCard item={item} />
            </motion.div>
          ))}
        </div>

        {content.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No content found matching your filters.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default BrowsePage;