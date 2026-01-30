import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { dbHelpers } from '@/lib/supabase';
import { Plus, Trash, Film, Tv, Zap } from 'lucide-react';

const AdminPanel = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('movies');

  // Simple generic form handler
  const handleAddContent = async (e, type) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // In a real app, you'd process genres/cast from string to array/json
    const payload = {
      ...data,
      rating: parseFloat(data.rating),
      release_year: parseInt(data.release_year),
      genres: data.genres ? data.genres.split(',').map(s => s.trim()) : [],
    };

    const { error } = await dbHelpers.addContent(type, payload);
    
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: `${type} added successfully!` });
      e.target.reset();
    }
    setLoading(false);
  };

  const ContentForm = ({ type }) => (
    <form onSubmit={(e) => handleAddContent(e, type)} className="space-y-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required className="bg-slate-800 border-slate-700" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rating">Rating (0-10)</Label>
          <Input id="rating" name="rating" type="number" step="0.1" required className="bg-slate-800 border-slate-700" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required className="bg-slate-800 border-slate-700" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="poster_url">Poster URL</Label>
          <Input id="poster_url" name="poster_url" type="url" required className="bg-slate-800 border-slate-700" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="backdrop_url">Backdrop URL</Label>
          <Input id="backdrop_url" name="backdrop_url" type="url" required className="bg-slate-800 border-slate-700" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="genres">Genres (comma separated)</Label>
        <Input id="genres" name="genres" placeholder="Action, Drama, Sci-Fi" className="bg-slate-800 border-slate-700" />
      </div>
      
      {type === 'movie' && (
        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-2"><Label>Duration</Label><Input name="duration" placeholder="2h 15m" className="bg-slate-800 border-slate-700"/></div>
           <div className="space-y-2"><Label>Year</Label><Input name="release_year" type="number" className="bg-slate-800 border-slate-700"/></div>
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Saving...' : `Add ${type.charAt(0).toUpperCase() + type.slice(1)}`}
      </Button>
    </form>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Content Management</h1>
          <div className="text-sm text-gray-400">Admin Mode</div>
        </div>

        <Tabs defaultValue="movies" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-slate-900">
            <TabsTrigger value="movies">Movies</TabsTrigger>
            <TabsTrigger value="series">Series</TabsTrigger>
            <TabsTrigger value="anime">Anime</TabsTrigger>
          </TabsList>

          <TabsContent value="movies">
            <Card className="bg-slate-900 border-slate-800 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Film className="w-5 h-5"/> Add New Movie</CardTitle>
                <CardDescription>Add a new movie to the catalog</CardDescription>
              </CardHeader>
              <CardContent>
                <ContentForm type="movie" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="series">
            <Card className="bg-slate-900 border-slate-800 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Tv className="w-5 h-5"/> Add New Series</CardTitle>
                <CardDescription>Create a new TV series entry</CardDescription>
              </CardHeader>
              <CardContent>
                <ContentForm type="series" />
                <div className="mt-4 p-4 bg-slate-800/50 rounded border border-yellow-600/30 text-yellow-500 text-sm">
                  Note: Episode management is available on the detail page or expanded view (not implemented in this simplified panel).
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="anime">
            <Card className="bg-slate-900 border-slate-800 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Zap className="w-5 h-5"/> Add New Anime</CardTitle>
                <CardDescription>Create a new Anime entry</CardDescription>
              </CardHeader>
              <CardContent>
                <ContentForm type="anime" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;