// Recently viewed recipes utility
const STORAGE_KEY = 'recipe_share_recently_viewed';
const MAX_RECENT = 10;

export const addRecentlyViewed = (recipe) => {
  try {
    const recent = getRecentlyViewed();
    // Remove if already exists
    const filtered = recent.filter(r => r.id !== recipe.id);
    // Add to beginning
    const updated = [{ ...recipe, viewedAt: Date.now() }, ...filtered].slice(0, MAX_RECENT);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving recently viewed:', err);
  }
};

export const getRecentlyViewed = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (err) {
    console.error('Error reading recently viewed:', err);
    return [];
  }
};

export const clearRecentlyViewed = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing recently viewed:', err);
  }
};

