import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
    "Taco", "Awesomesauce", "Meat", "Breakfast", "Lunch", "Dinner"
];

const tastyRecipes = [
    { title: "Chicken Meatball with Creamy Chees...", author: "By Andreas Paula", image: "/public/image5.png" },
    { title: "The Creamiest Creamy Chicken an...", author: "By Andreas Paula", image: "/public/image8.png" },
    { title: "The Best Easy One Pot Chicken and Rice", author: "By Andreas Paula", image: "/public/image7.png" },
];

const BlogSidebar = () => {
    return (
        <aside className="space-y-12">
            <div>
                <h3 className="font-inter font-semibold text-2xl text-black mb-6">Categories</h3>
                <div className="flex flex-wrap gap-4">
                    {categories.map(category => (
                        <Link to="#" key={category} className="bg-blue-sky px-6 py-3 rounded-xl font-inter font-bold text-sm text-black hover:bg-green-dark hover:text-white transition-colors">
                            {category}
                        </Link>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-inter font-semibold text-2xl text-black mb-8">Tasty Recipes</h3>
                <div className="space-y-6">
                    {tastyRecipes.map(recipe => (
                        <Link to="/recipe" key={recipe.title} className="flex items-center gap-5 group">
                            <img src={recipe.image} alt={recipe.title} className="w-32 h-24 object-cover rounded-2xl flex-shrink-0"/>
                            <div>
                                <h4 className="font-inter font-semibold text-lg text-black group-hover:text-green-dark transition-colors">{recipe.title}</h4>
                                <p className="font-inter text-sm text-black-60 mt-2">{recipe.author}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default BlogSidebar;
