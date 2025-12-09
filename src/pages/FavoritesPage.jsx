import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import RecipeCard from '../components/RecipeCard';

const FavoritesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchFavorites();
  }, [user]);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError(null);
      const favoriteData = await api.getFavorites(user.id);
      
      // Transform favorites to recipe format
      const recipes = await Promise.all(
        favoriteData.map(async (fav) => {
          try {
            const recipe = await api.getRecipe(fav.recipe_id);
            return {
              ...recipe,
              favorite_id: fav.id,
              liked: true
            };
          } catch (err) {
            console.error(`Error fetching recipe ${fav.recipe_id}:`, err);
            return null;
          }
        })
      );

      // Filter out null recipes (deleted recipes)
      setFavorites(recipes.filter(r => r !== null));
    } catch (err) {
      console.error('Error fetching favorites:', err);
      setError('Failed to load favorites. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (favoriteId, recipeId) => {
    if (!window.confirm('Are you sure you want to remove this recipe from your favorites?')) {
      return;
    }

    try {
      await api.removeFavorite(favoriteId);
      setFavorites(favorites.filter(fav => fav.favorite_id !== favoriteId));
    } catch (err) {
      alert('Error removing favorite. Please try again.');
      console.error('Error removing favorite:', err);
    }
  };

  const handleFavoriteChange = () => {
    fetchFavorites();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-dark"></div>
        <p className="mt-4 text-gray-600">Loading your favorites...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={fetchFavorites}
          className="bg-green-dark text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 lg:py-16">
      <div className="mb-8">
        <h1 className="font-inter font-semibold text-4xl lg:text-5xl text-black mb-4">
          My Favorite Recipes
        </h1>
        <p className="text-gray-600">
          {favorites.length === 0 
            ? "You haven't added any favorites yet." 
            : `You have ${favorites.length} favorite recipe${favorites.length !== 1 ? 's' : ''}.`}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-600 mb-4">No favorites yet</p>
          <p className="text-gray-500 mb-8">Start exploring recipes and add them to your favorites!</p>
          <button
            onClick={() => navigate('/recipes')}
            className="bg-green-dark text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            Browse Recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {favorites.map((recipe) => (
            <div key={recipe.id} className="relative group">
              <RecipeCard recipe={recipe} onFavoriteChange={handleFavoriteChange} />
              <button
                onClick={() => handleRemoveFavorite(recipe.favorite_id, recipe.id)}
                className="absolute bottom-4 right-4 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition-all opacity-0 group-hover:opacity-100 z-20"
                title="Remove from favorites"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;

