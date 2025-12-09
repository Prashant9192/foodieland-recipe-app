import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { api } from '../utils/api';
import { RecipeGridSkeleton } from '../components/LoadingSkeleton';
import Pagination from '../components/Pagination';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const RecipesPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedCategory = searchParams.get('category');
    const searchQuery = searchParams.get('search') || '';
    const sortBy = searchParams.get('sort') || 'newest';
    const currentPage = parseInt(searchParams.get('page')) || 1;
    const [recipes, setRecipes] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchInput, setSearchInput] = useState(searchQuery);

    // Fetch categories only once on component mount
    useEffect(() => {
        fetchCategories();
    }, []);

    // Fetch recipes when filters change
    useEffect(() => {
        fetchRecipes();
    }, [selectedCategory, searchQuery, sortBy, currentPage]);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_all_categories.php`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            // Fallback to default categories
            setCategories([
                { name: 'Breakfast', emoji: '🍙', bg_color: 'bg-yellow-50/70' },
                { name: 'Vegan', emoji: '🥬', bg_color: 'bg-lime-50/70' },
                { name: 'Meat', emoji: '🥩', bg_color: 'bg-rose-50/70' },
                { name: 'Dessert', emoji: '🍰', bg_color: 'bg-orange-50/70' },
                { name: 'Lunch', emoji: '🥪', bg_color: 'bg-slate-100/70' },
                { name: 'Chocolate', emoji: '🍫', bg_color: 'bg-amber-100/70' },
            ]);
        }
    };

    const fetchRecipes = async () => {
        try {
            setLoading(true);
            let result;
            if (searchQuery) {
                result = await api.searchRecipes(searchQuery, selectedCategory || '', sortBy, currentPage, 12);
            } else if (selectedCategory) {
                result = await api.getRecipesByCategory(selectedCategory, currentPage, 12);
            } else {
                result = await api.getAllRecipes(currentPage, 12);
            }

            if (result.recipes) {
                setRecipes(result.recipes);
                setPagination(result.pagination);
            } else {
                // Fallback for old API format
                setRecipes(Array.isArray(result) ? result : []);
                setPagination(null);
            }
            setError(null);
        } catch (err) {
            console.error('Error fetching recipes:', err);
            setError('Failed to load recipes. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        const newSearchParams = new URLSearchParams(searchParams);
        if (searchInput.trim()) {
            newSearchParams.set('search', searchInput.trim());
        } else {
            newSearchParams.delete('search');
        }
        setSearchParams(newSearchParams);
    };

    const handleSortChange = (newSort) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('sort', newSort);
        newSearchParams.set('page', '1'); // Reset to first page on sort change
        setSearchParams(newSearchParams);
    };

    const handlePageChange = (page) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('page', page.toString());
        setSearchParams(newSearchParams);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCategoryClick = (categoryName) => {
        const newSearchParams = new URLSearchParams(searchParams);
        if (categoryName === selectedCategory || categoryName === null) {
            newSearchParams.delete('category');
        } else {
            newSearchParams.set('category', categoryName);
        }
        setSearchParams(newSearchParams);
    };

    if (loading) {
        return (
            <div className="bg-gray-50/50">
                <div className="container mx-auto px-4 py-16">
                    <h1 className="text-4xl lg:text-5xl font-bold mb-2 text-center">All Our Recipes</h1>
                    <p className="text-center text-black-60 mb-8 max-w-2xl mx-auto">
                        Browse through our collection of simple and tasty recipes that you can make at home.
                    </p>
                    <RecipeGridSkeleton count={8} />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-50/50">
                <div className="container mx-auto px-4 py-16">
                    <div className="text-center">
                        <p className="text-red-600 mb-4">{error}</p>
                        <button
                            onClick={fetchRecipes}
                            className="bg-green-dark text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50/50">
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl lg:text-5xl font-bold mb-2 text-center">
                    {searchQuery
                        ? `Search Results${selectedCategory ? ` - ${selectedCategory}` : ''}`
                        : selectedCategory
                            ? `${selectedCategory} Recipes`
                            : 'All Our Recipes'}
                </h1>
                <p className="text-center text-black-60 mb-8 max-w-2xl mx-auto">
                    {searchQuery
                        ? `Found ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''} matching "${searchQuery}"`
                        : selectedCategory
                            ? `Browse through our collection of ${selectedCategory.toLowerCase()} recipes.`
                            : 'Browse through our collection of simple and tasty recipes that you can make at home.'
                    }
                </p>

                {/* Search Bar */}
                <div className="mb-8 max-w-2xl mx-auto">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder="Search recipes by name or description..."
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-dark"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-green-dark text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                        >
                            Search
                        </button>
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchInput('');
                                    const newSearchParams = new URLSearchParams(searchParams);
                                    newSearchParams.delete('search');
                                    setSearchParams(newSearchParams);
                                }}
                                className="bg-gray-200 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                            >
                                Clear
                            </button>
                        )}
                    </form>
                </div>

                {/* Sort and Filter */}
                <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
                    <div className="flex items-center gap-2">
                        <ArrowUpDown size={18} className="text-gray-600" />
                        <span className="text-sm text-gray-600 font-medium">Sort:</span>
                        <select
                            value={sortBy}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-dark"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="title_asc">Title (A-Z)</option>
                            <option value="title_desc">Title (Z-A)</option>
                        </select>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="mb-12">
                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => handleCategoryClick(null)}
                            className={`px-6 py-3 rounded-xl font-medium transition-colors ${!selectedCategory
                                    ? 'bg-green-dark text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            All Recipes
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id || cat.name}
                                onClick={() => handleCategoryClick(cat.name)}
                                className={`px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 ${selectedCategory === cat.name
                                        ? 'bg-green-dark text-white'
                                        : `${cat.bg_color || 'bg-gray-50/70'} text-gray-700 hover:shadow-md`
                                    }`}
                            >
                                <span className="text-xl">{cat.emoji || '📁'}</span>
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {recipes.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">
                            {selectedCategory
                                ? `No ${selectedCategory.toLowerCase()} recipes found. Check back later!`
                                : 'No recipes found. Check back later!'
                            }
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {recipes.map((recipe) => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))}
                        </div>
                        {pagination && (
                            <div className="mt-8">
                                <Pagination
                                    currentPage={pagination.current_page}
                                    totalPages={pagination.total_pages}
                                    onPageChange={handlePageChange}
                                />
                                <p className="text-center text-sm text-gray-600 mt-4">
                                    Showing {((pagination.current_page - 1) * pagination.per_page) + 1} to {Math.min(pagination.current_page * pagination.per_page, pagination.total_recipes)} of {pagination.total_recipes} recipes
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default RecipesPage;
