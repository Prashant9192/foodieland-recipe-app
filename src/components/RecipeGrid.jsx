import React, { useState, useEffect } from 'react';
import RecipeCard from './RecipeCard';
import AdCard from './AdCard';
import { api } from '../utils/api';

const RecipeGrid = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecipes();
    }, []);

    const fetchRecipes = async () => {
        try {
            const result = await api.getAllRecipes(1, 20); // Get first 20 recipes
            const allRecipes = result.recipes || (Array.isArray(result) ? result : []);
            // Take recipes starting from index 2, up to 11 items
            const recipesForGrid = allRecipes.slice(2, 11);
            setRecipes(recipesForGrid);
        } catch (error) {
            console.error('Error fetching recipes:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="bg-white py-12 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-dark"></div>
                        <p className="mt-4 text-gray-600">Loading recipes...</p>
                    </div>
                </div>
            </section>
        );
    }

    const items = [...recipes.slice(0, 5), 'ad', ...recipes.slice(5)];

    return (
        <section className="bg-white py-12 lg:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-inter font-semibold text-3xl lg:text-5xl text-black">Simple and tasty recipes</h2>
                    <p className="font-inter text-base text-black-60 mt-4">
                        Browse through our collection of simple and tasty recipes that you can make at home.
                    </p>
                </div>
                {recipes.length === 0 ? (
                    <div className="text-center py-12 mt-12">
                        <p className="text-gray-600">No recipes available at the moment.</p>
                    </div>
                ) : (
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {items.map((item, index) => {
                            if (item === 'ad') {
                                return <AdCard key={`ad-${index}`} />;
                            }
                            return <RecipeCard key={item.id} recipe={item} />;
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default RecipeGrid;
