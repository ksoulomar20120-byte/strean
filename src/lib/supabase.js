import { createClient } from '@supabase/supabase-js';

// --- Configuration ---
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const isSupabaseConfigured = supabaseUrl && supabaseAnonKey;

if (!isSupabaseConfigured) {
  console.warn('Supabase not configured. Using localStorage/mock data.');
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// --- Mock Data & LocalStorage Helpers (Fallback) ---
const getLocalData = (key, defaultData) => {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) {
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
    return JSON.parse(stored);
  } catch (e) {
    console.error(`Error parsing localStorage for ${key}`, e);
    return defaultData;
  }
};

const setLocalData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error setting localStorage for ${key}`, e);
  }
};

// Initial Mock Data Seeding
const MOCK_MOVIES = [
  { id: 1, title: 'Epic Adventure', description: 'A journey through time.', poster_url: 'https://images.unsplash.com/photo-1610616817237-dff4b556cce6', backdrop_url: 'https://images.unsplash.com/photo-1548281741-1160b392fc33', rating: 8.5, release_year: 2023, duration: '2h 15m', genres: ['Adventure', 'Sci-Fi'], type: 'movie' },
  { id: 2, title: 'Mystery Night', description: 'Who did it?', poster_url: 'https://images.unsplash.com/photo-1548912803-8355e980322d', backdrop_url: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9', rating: 9.0, release_year: 2022, duration: '1h 50m', genres: ['Mystery', 'Thriller'], type: 'movie' },
];

const MOCK_SERIES = [
  { id: 101, title: 'City Chronicles', description: 'Life in the big city.', poster_url: 'https://images.unsplash.com/photo-1587834423307-d4f6d356779a', backdrop_url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e63', rating: 8.7, genres: ['Drama'], type: 'series', seasons: 2 },
];

const MOCK_ANIME = [
  { id: 201, title: 'Dragon Spirit', description: 'Awaken the dragon within.', poster_url: 'https://images.unsplash.com/photo-1574117323765-150fe3d629ec', backdrop_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23', rating: 9.5, genres: ['Action', 'Fantasy'], type: 'anime', episode_count: 24 },
];

const MOCK_PROFILES = [
  { id: 1, user_id: 'mock-user-id', name: 'Viewer', avatar_color: '#8B5CF6', is_child: false }
];

// --- Helper Functions ---

export const authHelpers = {
  signUp: async (email, password) => {
    if (!supabase) {
      // Mock signup success
      return { data: { user: { id: 'mock-user-id', email } }, error: null };
    }
    return await supabase.auth.signUp({ email, password });
  },
  signIn: async (email, password) => {
    if (!supabase) {
      // Mock login success
      return { data: { user: { id: 'mock-user-id', email } }, error: null };
    }
    return await supabase.auth.signInWithPassword({ email, password });
  },
  signOut: async () => {
    if (!supabase) return { error: null };
    return await supabase.auth.signOut();
  },
  getSession: async () => {
    if (!supabase) {
      // Return a mock session if we want to simulate logged in state locally or just null
      // For this demo, let's assume we are logged in if a flag is set in localStorage, 
      // or just default to logged in for 'mock-user-id' if requested.
      // Better: let AuthContext manage state, here just return structure.
      return { session: { user: { id: 'mock-user-id', email: 'user@example.com' } }, error: null };
    }
    return await supabase.auth.getSession();
  }
};

export const dbHelpers = {
  // --- Profiles ---
  getProfiles: async (userId) => {
    if (!supabase) {
      const allProfiles = getLocalData('profiles', MOCK_PROFILES);
      // In mock mode, we just return all profiles or filter by mock ID
      const userProfiles = allProfiles.filter(p => p.user_id === userId);
      return { data: userProfiles, error: null };
    }
    const { data, error } = await supabase.from('profiles').select('*').eq('user_id', userId);
    return { data, error };
  },

  createProfile: async (profile) => {
    if (!supabase) {
      const profiles = getLocalData('profiles', MOCK_PROFILES);
      const newProfile = { ...profile, id: Date.now() };
      profiles.push(newProfile);
      setLocalData('profiles', profiles);
      return { data: newProfile, error: null };
    }
    const { data, error } = await supabase.from('profiles').insert([profile]).select();
    return { data: data ? data[0] : null, error };
  },

  // --- Movies ---
  getMovies: async () => {
    if (!supabase) return { data: getLocalData('movies', MOCK_MOVIES), error: null };
    const { data, error } = await supabase.from('movies').select('*');
    return { data, error };
  },

  getMovieById: async (id) => {
    if (!supabase) {
      const movies = getLocalData('movies', MOCK_MOVIES);
      const movie = movies.find(m => m.id.toString() === id.toString());
      return { data: movie, error: movie ? null : { message: 'Not found' } };
    }
    const { data, error } = await supabase.from('movies').select('*').eq('id', id).single();
    return { data, error };
  },

  // --- Series ---
  getSeries: async () => {
    if (!supabase) return { data: getLocalData('series', MOCK_SERIES), error: null };
    const { data, error } = await supabase.from('series').select('*');
    return { data, error };
  },

  getSeriesById: async (id) => {
    if (!supabase) {
      const series = getLocalData('series', MOCK_SERIES);
      const item = series.find(s => s.id.toString() === id.toString());
      return { data: item, error: item ? null : { message: 'Not found' } };
    }
    const { data, error } = await supabase.from('series').select('*').eq('id', id).single();
    return { data, error };
  },

  // --- Anime ---
  getAnime: async () => {
    if (!supabase) return { data: getLocalData('anime', MOCK_ANIME), error: null };
    const { data, error } = await supabase.from('anime').select('*');
    return { data, error };
  },

  getAnimeById: async (id) => {
    if (!supabase) {
      const anime = getLocalData('anime', MOCK_ANIME);
      const item = anime.find(a => a.id.toString() === id.toString());
      return { data: item, error: item ? null : { message: 'Not found' } };
    }
    const { data, error } = await supabase.from('anime').select('*').eq('id', id).single();
    return { data, error };
  },

  // --- Episodes ---
  getEpisodes: async (parentId, type = 'series') => {
    if (!supabase) {
      return { 
        data: Array.from({ length: 5 }).map((_, i) => ({
          id: i + 1,
          season_number: 1,
          episode_number: i + 1,
          title: `Episode ${i + 1}`,
          description: 'An exciting episode where things happen.',
          duration: '24m',
          thumbnail_url: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0'
        })), 
        error: null 
      };
    }
    const table = type === 'anime' ? 'anime_episodes' : 'episodes';
    const parentKey = type === 'anime' ? 'anime_id' : 'series_id';
    
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq(parentKey, parentId)
      .order('episode_number', { ascending: true });
    return { data, error };
  },

  // --- Watchlist ---
  addToWatchlist: async (userId, contentId, contentType, contentData) => {
    if (!supabase) {
      const watchlist = getLocalData('watchlist', []);
      if (!watchlist.find(i => i.content_id === contentId && i.content_type === contentType)) {
        watchlist.push({ 
          id: Date.now(), 
          user_id: userId, 
          content_id: contentId, 
          content_type: contentType,
          content: contentData 
        });
        setLocalData('watchlist', watchlist);
      }
      return { error: null };
    }
    const { error } = await supabase
      .from('watchlist')
      .insert([{ user_id: userId, content_id: contentId, content_type: contentType }]);
    return { error };
  },

  getWatchlist: async (userId) => {
    if (!supabase) {
      return { data: getLocalData('watchlist', []), error: null };
    }
    const { data, error } = await supabase.from('watchlist').select('*').eq('user_id', userId);
    return { data, error };
  },

  // --- Admin ---
  addContent: async (type, content) => {
    if (!supabase) {
      const table = type === 'movie' ? 'movies' : type === 'series' ? 'series' : 'anime';
      const current = getLocalData(table, []);
      const newItem = { ...content, id: Date.now(), type };
      current.push(newItem);
      setLocalData(table, current);
      return { data: newItem, error: null };
    }
    return { error: { message: "Supabase write not implemented in this demo" } };
  }
};