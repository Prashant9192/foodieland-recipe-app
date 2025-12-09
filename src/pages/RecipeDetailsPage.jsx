import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, Printer, Share, UtensilsCrossed, Timer, Heart, Star } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { api } from '../utils/api';
import { generateSlug } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { addRecentlyViewed } from '../utils/recentlyViewed';
import { RecipeDetailsSkeleton } from '../components/LoadingSkeleton';

// Review Form Component
const ReviewForm = ({ recipeId, onReviewAdded }) => {
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please enter a comment');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.addReview({
        user_id: user.id,
        recipe_id: parseInt(recipeId),
        rating: rating,
        comment: comment.trim()
      });
      setComment('');
      setRating(5);
      success('Review submitted successfully!');
      onReviewAdded();
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to submit review. Please try again.';
      setError(errorMsg);
      showError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4 text-sm">
          {error}
        </div>
      )}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="focus:outline-none"
            >
              <Star
                size={24}
                className={star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-dark"
          rows="4"
          placeholder="Share your thoughts about this recipe..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-green-dark text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
};

const RecipeDetailsPage = () => {
  const { id } = useParams(); // Changed from slug to id
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [recipe, setRecipe] = useState(null);
  const [recommendedRecipes, setRecommendedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);

  // Fetch recipe and recommended recipes when ID changes
  useEffect(() => {
    if (id) {
      fetchRecipe();
      fetchRecommendedRecipes();
    }
  }, [id]);

  // Fetch user-specific data when user or ID changes
  useEffect(() => {
    if (id && user) {
      checkFavorite();
      fetchReviews();
    }
  }, [id, user]);

  const fetchRecipe = async () => {
    try {
      setLoading(true);
      const data = await api.getRecipe(id);
      setRecipe(data);
      setError(null);
      // Add to recently viewed
      addRecentlyViewed(data);
    } catch (err) {
      console.error('Error fetching recipe:', err);
      setError('Recipe not found');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendedRecipes = async () => {
    try {
      const result = await api.getAllRecipes();
      const allRecipes = result.recipes || result; // Handle both formats
      const filtered = allRecipes.filter(r => r.id !== parseInt(id)).slice(0, 4);
      setRecommendedRecipes(filtered);
    } catch (err) {
      console.error('Error fetching recommended recipes:', err);
    }
  };

  const fetchReviews = async () => {
    try {
      const data = await api.getReviews(id);
      setReviews(data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  const checkFavorite = async () => {
    try {
      const favorites = await api.getFavorites(user.id);
      setIsFavorite(favorites.some(fav => fav.recipe_id === parseInt(id)));
    } catch (err) {
      console.error('Error checking favorite:', err);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      showError('Please login to add favorites');
      return;
    }

    try {
      if (isFavorite) {
        // Find favorite ID and remove
        const favorites = await api.getFavorites(user.id);
        const favorite = favorites.find(fav => fav.recipe_id === parseInt(id));
        if (favorite) {
          await api.removeFavorite(favorite.id);
        }
        success('Removed from favorites');
      } else {
        await api.addFavorite({
          user_id: user.id,
          recipe_id: parseInt(id)
        });
        success('Added to favorites');
      }
      setIsFavorite(!isFavorite);
    } catch (err) {
      showError('Error updating favorite');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareData = {
      title: recipe?.title || 'Recipe',
      text: recipe?.description || 'Check out this recipe!',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        success('Recipe shared successfully!');
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        success('Link copied to clipboard!');
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error sharing:', err);
      }
    }
  };

  if (loading) {
    return <RecipeDetailsSkeleton />;
  }

  if (error || !recipe) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Recipe Not Found</h1>
        <p className="text-lg text-black-60">Sorry, we couldn't find the recipe you're looking for.</p>
        <Link to="/recipes" className="text-green-dark hover:underline mt-8 inline-block font-semibold">Back to All Recipes</Link>
      </div>
    );
  }

  const { title, author, date, prepTime, cookTime, category, image, description, ingredients, directions, nutrition } = recipe;

  return (
    <div className="container mx-auto px-4 py-8 lg:py-16 print-content">
      {/* Header Section */}
      <header className="text-center lg:text-left">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <h1 className="font-inter font-semibold text-4xl lg:text-6xl text-black max-w-2xl">{title}</h1>
          <div className="flex gap-4 no-print">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
            >
              <div className="bg-blue-sky p-3 rounded-full"><Printer size={20} /></div> PRINT
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
            >
              <div className="bg-blue-sky p-3 rounded-full"><Share size={20} /></div> SHARE
            </button>
          </div>
        </div>
        <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-8 gap-y-4 mt-8">
          <div className="flex items-center gap-3">
            <img src={author.avatar} alt={author.name} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <p className="font-inter font-bold text-base">{author.name}</p>
              <p className="font-inter text-sm text-black-60">{date}</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-12 bg-black-60/20"></div>
          <div className="flex items-center gap-3">
            <Timer size={24} />
            <div>
              <p className="font-inter font-medium text-xs tracking-widest">PREP TIME</p>
              <p className="font-inter text-sm text-black-60">{prepTime}</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-12 bg-black-60/20"></div>
          <div className="flex items-center gap-3">
            <Timer size={24} />
            <div>
              <p className="font-inter font-medium text-xs tracking-widest">COOK TIME</p>
              <p className="font-inter text-sm text-black-60">{cookTime}</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-12 bg-black-60/20"></div>
          <div className="flex items-center gap-3">
            <UtensilsCrossed size={24} />
            <p className="font-inter text-sm text-black-60">{category}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column */}
        <div className="lg:col-span-2">
          <div className="relative rounded-3xl overflow-hidden">
            <img src={image || '/banner.png'} alt={title} className="w-full h-auto" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform">
                <Play size={32} className="text-blue-dark fill-current" />
              </button>
            </div>
            <button
              onClick={handleToggleFavorite}
              className="absolute top-4 right-4 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
            >
              <Heart size={24} className={isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'} />
            </button>
          </div>
          <p className="font-inter text-base text-black-60 leading-relaxed mt-8">
            {description}
          </p>

          {/* Ingredients */}
          {ingredients && (ingredients.main?.length > 0 || ingredients.sauce?.length > 0) && (
            <div className="mt-12">
              <h2 className="font-inter font-semibold text-4xl text-black">Ingredients</h2>
              {ingredients.main && ingredients.main.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-inter font-semibold text-2xl text-black">For main dish</h3>
                  <ul className="mt-6 space-y-4">
                    {ingredients.main.map((item, index) => (
                      <li key={index} className="border-b border-black-60/10 pb-4 flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full flex-shrink-0 mt-1 border-2 border-gray-icon"></div>
                        <p className="font-inter text-lg text-black">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {ingredients.sauce && ingredients.sauce.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-inter font-semibold text-2xl text-black">For the sauce</h3>
                  <ul className="mt-6 space-y-4">
                    {ingredients.sauce.map((item, index) => (
                      <li key={index} className="border-b border-black-60/10 pb-4 flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full flex-shrink-0 mt-1 border-2 border-gray-icon"></div>
                        <p className="font-inter text-lg text-black">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Directions */}
          {directions && directions.length > 0 && (
            <div className="mt-12">
              <h2 className="font-inter font-semibold text-4xl text-black">Directions</h2>
              <ul className="mt-8 space-y-8">
                {directions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full flex-shrink-0 mt-1 border-2 border-gray-icon"></div>
                    <div>
                      <h3 className="font-inter font-semibold text-2xl text-black">{item.step}. {item.text}</h3>
                      <p className="font-inter text-base text-black-60 leading-relaxed mt-4">{item.details}</p>
                      {item.image && <img src={item.image} alt={`Step ${item.step}`} className="mt-6 rounded-2xl w-full" />}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Reviews Section */}
          <div className="mt-12">
            <h2 className="font-inter font-semibold text-4xl text-black mb-6">Reviews</h2>

            {/* Add Review Form */}
            {user ? (
              <ReviewForm recipeId={id} onReviewAdded={fetchReviews} />
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-800">
                  <Link to="/login" className="underline font-medium">Login</Link> to leave a review
                </p>
              </div>
            )}

            {reviews.length === 0 ? (
              <p className="text-gray-600">No reviews yet. Be the first to review!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">{review.reviewer}</p>
                      <span className="text-yellow-600">{'⭐'.repeat(review.rating)}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {review.created_at ? new Date(review.created_at).toLocaleDateString() : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <aside className="space-y-12">
          {/* Nutrition Card */}
          {nutrition && nutrition.length > 0 && (
            <div className="bg-blue-sky rounded-3xl p-8">
              <h3 className="font-inter font-semibold text-2xl text-black">Nutrition Information</h3>
              <ul className="mt-6 space-y-4">
                {nutrition.map((info, idx) => (
                  <li key={idx} className="flex justify-between items-center border-b border-black-60/10 pb-4">
                    <span className="font-inter font-medium text-lg text-black-60">{info.label}</span>
                    <span className="font-inter font-medium text-lg text-black">{info.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <div className="text-center mt-24">
        <Link to="/recipes" className="bg-black text-white font-inter font-semibold text-sm rounded-xl px-8 py-5 hover:bg-gray-800 transition-colors">
          Back to All Recipes
        </Link>
      </div>

      {/* You may like these */}
      {recommendedRecipes.length > 0 && (
        <div className="mt-24">
          <h2 className="text-center font-inter font-semibold text-4xl text-black">You may like these recipe too</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {recommendedRecipes.map(rec => (
              <RecipeCard key={rec.id} recipe={rec} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetailsPage;
