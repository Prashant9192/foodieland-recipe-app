import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const Categories = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_all_categories.php`);
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            // Fallback to default categories if API fails
            setCategories([
                { name: 'Breakfast', bg_color: 'bg-yellow-50/70', emoji: '🍙' },
                { name: 'Vegan', bg_color: 'bg-lime-50/70', emoji: '🥬' },
                { name: 'Meat', bg_color: 'bg-rose-50/70', emoji: '🥩' },
                { name: 'Dessert', bg_color: 'bg-orange-50/70', emoji: '🍰' },
                { name: 'Lunch', bg_color: 'bg-slate-100/70', emoji: '🥪' },
                { name: 'Chocolate', bg_color: 'bg-amber-100/70', emoji: '🍫' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryClick = (categoryName) => {
        navigate(`/recipes?category=${encodeURIComponent(categoryName)}`);
    };

    if (loading) {
        return (
            <section className="container mx-auto px-4 py-12 lg:py-24">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-dark"></div>
                </div>
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 py-12 lg:py-24">
            <div className="flex justify-between items-center mb-12">
                <h2 className="font-inter font-semibold text-3xl lg:text-5xl text-black relative inline-block">
                    Categories
                    <svg className="absolute -bottom-3 left-0 w-full h-auto" viewBox="0 0 246 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.52856 12.3521C41.4823 5.43257 151.748 -7.34483 243.443 14.0522" stroke="#3478F5" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                </h2>
                <button
                    onClick={() => navigate('/recipes')}
                    className="bg-blue-light-bg text-black font-inter font-semibold text-sm rounded-xl px-6 py-4 hover:bg-blue-200 transition-colors"
                >
                    View All Categories
                </button>
            </div>
            {categories.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-600">No categories available</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                    {categories.map(category => (
                        <div
                            key={category.id || category.name}
                            onClick={() => handleCategoryClick(category.name)}
                            className={`${category.bg_color || 'bg-gray-50/70'} rounded-3xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer`}
                        >
                            <div className="text-6xl mb-4">{category.emoji || '📁'}</div>
                            <h3 className="font-inter font-semibold text-lg text-black">{category.name}</h3>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default Categories;
