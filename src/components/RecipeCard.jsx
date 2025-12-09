import React, { useState, useEffect } from 'react';
import { Heart, Timer, UtensilsCrossed, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

const RecipeCard = ({ recipe, onFavoriteChange }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(recipe.liked || false);
  const [favoriteId, setFavoriteId] = useState(null);
  const [rating, setRating] = useState(null);

  // Handle both API format and legacy format
  const image = recipe.image || '/banner.png';
  const title = recipe.title || 'Untitled Recipe';
  const time = recipe.time || '30 Minutes';
  const category = recipe.category || 'Recipe';
  const id = recipe.id;

  useEffect(() => {
    if (user && id) {
      checkFavoriteStatus();
    }
    fetchRating();
  }, [user, id]);

  const fetchRating = async () => {
    try {
      const response = await api.getRecipeRating(id);
      if (response.status === 'success') {
        setRating(response);
      }
    } catch (err) {
      console.error('Error fetching rating:', err);
    }
  };

  const checkFavoriteStatus = async () => {
    try {
      const response = await api.checkFavorite(user.id, id);
      if (response.status === 'success') {
        setIsFavorite(response.is_favorite);
        if (response.is_favorite && response.favorite_id) {
          setFavoriteId(response.favorite_id);
        }
      }
    } catch (err) {
      console.error('Error checking favorite:', err);
    }
  };

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      if (window.confirm('Please login to add favorites. Would you like to go to login page?')) {
        navigate('/login');
      }
      return;
    }

    try {
      if (isFavorite) {
        if (favoriteId) {
          await api.removeFavorite(favoriteId);
        } else {
          await api.removeFavoriteByRecipeId(user.id, id);
        }
        setIsFavorite(false);
        setFavoriteId(null);
      } else {
        const response = await api.addFavorite({
          user_id: user.id,
          recipe_id: id
        });
        if (response.status === 'success') {
          setIsFavorite(true);
          // We'll get the favorite_id on next check
          await checkFavoriteStatus();
        }
      }
      if (onFavoriteChange) {
        onFavoriteChange();
      }
    } catch (err) {
      alert('Error updating favorite. Please try again.');
      console.error('Error toggling favorite:', err);
    }
  };

  return (
    <Link to={`/recipes/${id}`} className="bg-white rounded-3xl overflow-hidden group shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col hover:-translate-y-1">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <button
          className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 z-10"
          onClick={handleToggleFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={20} className={isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'} />
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-inter font-semibold text-lg lg:text-xl text-black h-16 flex-grow">{title}</h3>
        {rating && rating.avg_rating > 0 && (
          <div className="flex items-center gap-1 mt-2">
            <Star size={16} className="text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{rating.avg_rating.toFixed(1)}</span>
            <span className="text-xs text-gray-500">({rating.total_reviews})</span>
          </div>
        )}
        <div className="flex items-center space-x-4 mt-4 text-sm text-black-60">
          <div className="flex items-center space-x-2">
            <Timer size={18} />
            <span>{time}</span>
          </div>
          <div className="flex items-center space-x-2">
            <UtensilsCrossed size={18} />
            <span>{category}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default React.memo(RecipeCard);
