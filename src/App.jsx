import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { AppProvider } from '@/contexts/AppContext';
import { Toaster } from '@/components/ui/toaster';
import ScrollToTop from '@/components/ScrollToTop';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import ProfileSelectionPage from '@/pages/ProfileSelectionPage';
import MainLayout from '@/components/MainLayout';
import StreamHomePage from '@/pages/StreamHomePage';
import BrowsePage from '@/pages/BrowsePage';
import MyListPage from '@/pages/MyListPage';

// New Pages
import MovieDetailPage from '@/pages/MovieDetailPage';
import SeriesDetailPage from '@/pages/SeriesDetailPage';
import AnimeDetailPage from '@/pages/AnimeDetailPage';
import AdminPanel from '@/pages/AdminPanel';

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route
              path="/profiles"
              element={
                <ProtectedRoute>
                  <ProfileSelectionPage />
                </ProtectedRoute>
              }
            />
            
            {/* Main Application Routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute requireProfile>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<StreamHomePage />} />
              <Route path="home" element={<StreamHomePage />} />
              <Route path="browse" element={<BrowsePage />} />
              <Route path="my-list" element={<MyListPage />} />
              
              {/* Detail Pages */}
              <Route path="movie/:id" element={<MovieDetailPage />} />
              <Route path="series/:id" element={<SeriesDetailPage />} />
              <Route path="anime/:id" element={<AnimeDetailPage />} />
              
              {/* Admin */}
              <Route path="admin" element={<AdminPanel />} />
            </Route>
          </Routes>
          <Toaster />
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;