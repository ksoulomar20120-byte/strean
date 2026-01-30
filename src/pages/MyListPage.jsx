import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ContentCard from '@/components/ContentCard';

const MyListPage = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    // Mock data - replace with Supabase fetch
    setWatchlist([]);
  }, []);

  return (
    <>
      <Helmet>
        <title>My List - StreamFlix</title>
        <meta name="description" content="Your personal watchlist of favorite movies, series, and anime." />
      </Helmet>

      <div className="min-h-screen px-4 lg:px-16 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">My List</h1>

        {watchlist.length === 0 ? (
          <div className="text-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-gray-400 text-xl mb-4">Your watchlist is empty</p>
              <p className="text-gray-500">Add titles by clicking the + button on any content</p>
            </motion.div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {watchlist.map((item, index) => (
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
        )}
      </div>
    </>
  );
};

export default MyListPage;