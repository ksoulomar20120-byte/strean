import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [preferences, setPreferences] = useState({
    theme: 'dark',
    autoplay: true,
    subtitles: false,
  });

  useEffect(() => {
    // Load selected profile from localStorage safely
    try {
      const savedProfile = localStorage.getItem('selectedProfile');
      if (savedProfile) {
        setSelectedProfile(JSON.parse(savedProfile));
      }
    } catch (e) {
      console.error("Failed to parse selected profile from local storage", e);
      localStorage.removeItem('selectedProfile');
    }

    // Load preferences from localStorage safely
    try {
      const savedPreferences = localStorage.getItem('userPreferences');
      if (savedPreferences) {
        setPreferences(JSON.parse(savedPreferences));
      }
    } catch (e) {
      console.error("Failed to parse preferences from local storage", e);
    }
  }, []);

  const selectProfile = (profile) => {
    if (!profile) return;
    setSelectedProfile(profile);
    localStorage.setItem('selectedProfile', JSON.stringify(profile));
  };

  const clearProfile = () => {
    setSelectedProfile(null);
    localStorage.removeItem('selectedProfile');
  };

  const updatePreferences = (newPreferences) => {
    const updated = { ...preferences, ...newPreferences };
    setPreferences(updated);
    localStorage.setItem('userPreferences', JSON.stringify(updated));
  };

  const value = {
    selectedProfile,
    selectProfile,
    clearProfile,
    preferences,
    updatePreferences,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};