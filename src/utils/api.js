import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

// Generate slug from title
export const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// Transform API recipe to frontend format
export const transformRecipe = (recipe) => {
  return {
    ...recipe,
    slug: generateSlug(recipe.title),
    time: '30 Minutes', // Default, can be extended later
    category: recipe.category || 'Recipe',
    liked: false, // Will be checked against favorites API
    author: {
      name: recipe.author || 'Unknown',
      avatar: recipe.author_avatar || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50"%3E%3Ccircle cx="25" cy="25" r="25" fill="%23e5e7eb"/%3E%3Cpath d="M25 23c3.3 0 6-2.7 6-6s-2.7-6-6-6-6 2.7-6 6 2.7 6 6 6zm0 2c-4.4 0-8 3.6-8 8v2h16v-2c0-4.4-3.6-8-8-8z" fill="%239ca3af"/%3E%3C/svg%3E'
    },
    date: recipe.created_at ? new Date(recipe.created_at).toLocaleDateString() : new Date().toLocaleDateString(),
    prepTime: '15 Minutes', // Default
    cookTime: '15 Minutes', // Default
    ingredients: {
      main: recipe.description ? recipe.description.split('\n').filter(Boolean) : [],
      sauce: []
    },
    directions: recipe.description ? [
      {
        step: 1,
        text: 'Prepare ingredients',
        details: recipe.description
      }
    ] : [],
    nutrition: [
      { label: 'Calories', value: recipe.calories || 'N/A' },
      { label: 'Total Fat', value: recipe.total_fat || 'N/A' },
      { label: 'Protein', value: recipe.protein || 'N/A' },
      { label: 'Carbohydrate', value: recipe.carbohydrate || 'N/A' },
      ...(recipe.cholesterol ? [{ label: 'Cholesterol', value: recipe.cholesterol }] : [])
    ]
  };
};

// API functions
export const api = {
  // Recipes
  getAllRecipes: async (page = 1, limit = 12) => {
    const response = await axios.get(`${API_BASE_URL}/get_all_recipes.php?page=${page}&limit=${limit}`);
    if (response.data.recipes) {
      return {
        recipes: response.data.recipes.map(transformRecipe),
        pagination: response.data.pagination
      };
    }
    // Fallback for old format
    return {
      recipes: response.data.map(transformRecipe),
      pagination: null
    };
  },

  getRecipesByCategory: async (category, page = 1, limit = 12) => {
    const response = await axios.get(`${API_BASE_URL}/get_recipes_by_category.php?category=${encodeURIComponent(category)}&page=${page}&limit=${limit}`);
    if (response.data.recipes) {
      return {
        recipes: response.data.recipes.map(transformRecipe),
        pagination: response.data.pagination
      };
    }
    // Fallback for old format
    return {
      recipes: response.data.map(transformRecipe),
      pagination: null
    };
  },

  getRecipe: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/get_recipe.php?id=${id}`);
    if (response.data.status === 'error') {
      throw new Error(response.data.message);
    }
    return transformRecipe(response.data);
  },

  // Reviews
  getReviews: async (recipeId) => {
    const response = await axios.get(`${API_BASE_URL}/get_reviews.php?recipe_id=${recipeId}`);
    return response.data;
  },

  addReview: async (reviewData) => {
    const response = await axios.post(`${API_BASE_URL}/add_review.php`, reviewData);
    return response.data;
  },

  // Favorites
  getFavorites: async (userId) => {
    const response = await axios.get(`${API_BASE_URL}/get_favorites.php?user_id=${userId}`);
    return response.data;
  },

  addFavorite: async (favoriteData) => {
    const response = await axios.post(`${API_BASE_URL}/add_favorite.php`, favoriteData);
    return response.data;
  },

  removeFavorite: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/remove_favorite.php?id=${id}`);
    return response.data;
  },

  checkFavorite: async (userId, recipeId) => {
    const response = await axios.get(`${API_BASE_URL}/check_favorite.php?user_id=${userId}&recipe_id=${recipeId}`);
    return response.data;
  },

  removeFavoriteByRecipeId: async (userId, recipeId) => {
    // First get the favorite ID
    const checkResponse = await axios.get(`${API_BASE_URL}/check_favorite.php?user_id=${userId}&recipe_id=${recipeId}`);
    if (checkResponse.data.is_favorite && checkResponse.data.favorite_id) {
      const response = await axios.get(`${API_BASE_URL}/remove_favorite.php?id=${checkResponse.data.favorite_id}`);
      return response.data;
    }
    return { status: 'error', message: 'Favorite not found' };
  },

  // Search
  searchRecipes: async (query, category = '', sort = 'newest', page = 1, limit = 12) => {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (category) params.append('category', category);
    if (sort) params.append('sort', sort);
    params.append('page', page);
    params.append('limit', limit);
    const response = await axios.get(`${API_BASE_URL}/search_recipes.php?${params.toString()}`);
    if (response.data.recipes) {
      return {
        recipes: response.data.recipes.map(transformRecipe),
        pagination: response.data.pagination
      };
    }
    // Fallback for old format
    return {
      recipes: response.data.map(transformRecipe),
      pagination: null
    };
  },

  // Ratings
  getRecipeRating: async (recipeId) => {
    const response = await axios.get(`${API_BASE_URL}/get_recipe_rating.php?recipe_id=${recipeId}`);
    return response.data;
  }
};

