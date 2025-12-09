import React, { useState, useEffect } from 'react';
import { Timer, Drumstick, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const Hero = () => {
    const [featuredRecipe, setFeaturedRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeaturedRecipe();
    }, []);

    const fetchFeaturedRecipe = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_featured_recipe.php`);
            if (response.data && response.data.id) {
                setFeaturedRecipe(response.data);
            }
        } catch (error) {
            console.error('Error fetching featured recipe:', error);
        } finally {
            setLoading(false);
        }
    };

    // Fallback to default content if no featured recipe
    const recipe = featuredRecipe || {
        title: 'Spicy delicious chicken wings',
        description: 'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.',
        prep_time: '30 Minutes',
        category: 'Chicken',
        author: 'John Smith',
        date: '15 March 2022',
        image: '/public/banner.png',
        slug: 'spicy-delicious-chicken-wings'
    };

    return (
        <section className="py-12 overflow-x-clip">
            <div className="container mx-auto px-4">
                <div className="relative flex flex-col lg:flex-row items-center">

                    {/* Left Content with background */}
                    <div className="relative w-full lg:w-[58%] bg-blue-light-bg rounded-[50px] z-10 order-2 lg:order-1">
                        <div className="p-8 md:p-12 lg:pl-16 lg:py-20 text-center lg:text-left">
                            <div className="bg-white rounded-full px-4 py-2 inline-flex items-center gap-2 shadow-sm mb-6">
                                <span className="font-inter font-semibold text-sm text-black">Hot Recipes</span>
                            </div>

                            <h1 className="font-inter font-bold text-4xl md:text-5xl lg:text-6xl text-black mt-4 leading-tight">
                                {recipe.title}
                            </h1>
                            <p className="font-inter text-base text-black-60 mt-6 leading-relaxed max-w-lg mx-auto lg:mx-0">
                                {recipe.description}
                            </p>

                            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
                                {recipe.prep_time && (
                                    <div className="flex items-center gap-2 bg-gray-200/50 rounded-full px-3 py-1">
                                        <Timer size={18} className="text-black-60" />
                                        <span className="font-inter text-sm font-medium text-black-60">{recipe.prep_time}</span>
                                    </div>
                                )}
                                {recipe.category && (
                                    <div className="flex items-center gap-2 bg-gray-200/50 rounded-full px-3 py-1">
                                        <Drumstick size={18} className="text-black-60" />
                                        <span className="font-inter text-sm font-medium text-black-60">{recipe.category}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mt-12">
                                <div className="flex items-center gap-4">
                                    <img
                                        src={recipe.author_avatar || "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/2649/d4c7/dab521f6cd5545aa07040c074c97ef51"}
                                        alt={recipe.author || "Author"}
                                        className="w-14 h-14 rounded-full object-cover border-2 border-white"
                                    />
                                    <div>
                                        <p className="font-inter font-bold text-base text-black">{recipe.author || 'John Smith'}</p>
                                        <p className="font-inter text-sm text-black-60">
                                            {recipe.date || recipe.created_at ? new Date(recipe.date || recipe.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }) : '15 March 2022'}
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    to={`/recipes/${recipe.id || recipe.slug}`}
                                    className="bg-black text-white font-inter font-semibold text-sm rounded-full px-6 py-4 flex items-center gap-3 hover:bg-gray-800 transition-colors shadow-lg"
                                >
                                    <span>View Recipes</span>
                                    <div className="bg-white rounded-full w-6 h-6 flex items-center justify-center">
                                        <Play size={14} className="text-black fill-black ml-0.5" />
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative w-full lg:w-[50%] h-80 lg:h-auto order-1 lg:order-2 mt-[-2rem] lg:mt-0 lg:ml-[-8%] z-20">
                        <img
                            src={recipe.image || '/public/banner.png'}
                            alt={recipe.title}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
