import React, { createContext, useContext, useState, useEffect } from 'react';
import { authHelpers, supabase } from '@/lib/supabase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Function to handle session state
    const initializeAuth = async () => {
      try {
        const { session: currentSession, error } = await authHelpers.getSession();
        
        if (error) {
          console.error("Auth session check error:", error);
        }

        setSession(currentSession);
        setUser(currentSession?.user ?? null);
      } catch (e) {
        console.error("Auth initialization failed:", e);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes only if supabase is active
    let subscription = null;
    if (supabase) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      });
      subscription = data.subscription;
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  const signUp = async (email, password) => {
    setLoading(true);
    const result = await authHelpers.signUp(email, password);
    // Manually set user if in mock mode for immediate feedback
    if (!supabase && !result.error && result.data?.user) {
        setUser(result.data.user);
        setSession({ user: result.data.user });
    }
    setLoading(false);
    return result;
  };

  const signIn = async (email, password) => {
    setLoading(true);
    const result = await authHelpers.signIn(email, password);
    // Manually set user if in mock mode for immediate feedback
    if (!supabase && !result.error && result.data?.user) {
        setUser(result.data.user);
        setSession({ user: result.data.user });
    }
    setLoading(false);
    return result;
  };

  const signOut = async () => {
    setLoading(true);
    const result = await authHelpers.signOut();
    if (!result.error) {
      setUser(null);
      setSession(null);
    }
    setLoading(false);
    return result;
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};