import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Edit } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { dbHelpers } from '@/lib/supabase';
import ProfileCard from '@/components/ProfileCard';
import CreateProfileModal from '@/components/CreateProfileModal';
import { useToast } from '@/components/ui/use-toast';

const ProfileSelectionPage = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { selectProfile } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Check auth status first
    if (!authLoading) {
      if (!user) {
        navigate('/login');
        return;
      }
      loadProfiles();
    }
  }, [user, authLoading, navigate]);

  const loadProfiles = async () => {
    if (!user) return;

    try {
      const { data, error } = await dbHelpers.getProfiles(user.id);
      
      if (error) {
        console.error("Profile fetch error:", error);
        toast({
          title: "Error Loading Profiles",
          description: error.message || "Failed to fetch profiles.",
          variant: "destructive",
        });
        setProfiles([]);
      } else {
        setProfiles(data || []);
      }
    } catch (err) {
      console.error("Unexpected profile fetch error:", err);
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProfile = (profile) => {
    if (!profile) {
      console.error("Attempted to select null profile");
      return;
    }
    selectProfile(profile);
    navigate('/home');
  };

  const handleCreateProfile = async (profileData) => {
    if (!user) return;
    
    try {
      const { data, error } = await dbHelpers.createProfile({
        ...profileData,
        user_id: user.id,
      });

      if (error) {
        toast({
          title: "Error Creating Profile",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Profile Created!",
          description: `${profileData.name}'s profile has been created.`,
        });
        loadProfiles();
        setShowCreateModal(false);
      }
    } catch (err) {
      console.error("Create profile error:", err);
      toast({ title: "Error", description: "Could not create profile.", variant: "destructive" });
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Who's Watching? - StreamFlix</title>
        <meta name="description" content="Select your profile to continue watching on StreamFlix." />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 px-4 py-8">
        <div className="w-full max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
          >
            Who's Watching?
          </motion.h1>

          {profiles.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {profiles.map((profile, index) => (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProfileCard
                    profile={profile}
                    onClick={() => handleSelectProfile(profile)}
                  />
                </motion.div>
              ))}

              {profiles.length < 5 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: profiles.length * 0.1 }}
                  onClick={() => setShowCreateModal(true)}
                  className="aspect-square rounded-xl border-2 border-dashed border-purple-500/50 hover:border-purple-500 bg-slate-800/30 hover:bg-slate-800/50 backdrop-blur-sm transition-all flex flex-col items-center justify-center gap-3 group w-full"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-gray-300 font-medium">Add Profile</span>
                </motion.button>
              )}
            </div>
          ) : (
             // Fallback UI when no profiles exist
             <div className="flex flex-col items-center justify-center space-y-6">
               <div className="bg-slate-800/50 p-8 rounded-xl backdrop-blur-sm border border-slate-700 text-center max-w-md">
                 <h2 className="text-2xl font-bold text-white mb-2">Welcome!</h2>
                 <p className="text-gray-300 mb-6">Create your first profile to start watching.</p>
                 <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Plus className="w-5 h-5" />
                    Create Profile
                  </button>
               </div>
             </div>
          )}

          {profiles.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-12"
            >
              <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 mx-auto">
                <Edit className="w-5 h-5" />
                <span>Manage Profiles</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {showCreateModal && (
        <CreateProfileModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateProfile}
        />
      )}
    </>
  );
};

export default ProfileSelectionPage;