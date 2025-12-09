import React from 'react';
import { Search } from 'lucide-react';
import BlogPostCard from '../components/BlogPostCard';
import BlogSidebar from '../components/BlogSidebar';

const mainPost = {
    image: "/public/blogs1.png",
    authorAvatar: "public/post/Oval.png",
    authorName: "John Smith",
    date: "15 March 2022",
    title: "Crochet Projects for Noodle Lovers",
    content: "Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim veniam, quis nostrud..."
};

const otherPosts = [
    {
        image: "/public/blogs2.png",
        authorAvatar: "/public/post/Oval.png",
        authorName: "Maria Orlova",
        date: "15 March 2022",
        title: "12 Speedy Things to Do in London",
    },
    {
        image: "/public/blogs3.png",
        authorAvatar: "/public/post/Oval.png",
        authorName: "John Smith",
        date: "15 March 2022",
        title: "What Is the Best Blog Platform for You?",
    },
    {
        image: "/public/blogs4.png",
        authorAvatar: "/public/post/Oval.png",
        authorName: "John Smith",
        date: "15 March 2022",
        title: "The Best Way to Store Your Files",
    },
    {
        image: "/public/blogs5.png",
        authorAvatar: "/public/post/Oval.png",
        authorName: "Maria Orlova",
        date: "15 March 2022",
        title: "Japanese Fried Rice with Asparagus",
    },
    {
        image: "/public/blogs1.png",
      authorAvatar: "/public/post/Oval.png",
      authorName: "John Smith",
      date: "15 March 2022",
      title: "The Best Burger in Town",
    },
    {
      image: "/public/image3.png",
      authorAvatar: "/public/post/Oval.png",
      authorName: "Maria Orlova",
      date: "15 March 2022",
      title: "How to Make a Healthy Salad",
    },
];

const BlogPage = () => {
    return (
        <div className="container mx-auto px-4 py-12 lg:py-24">
            {/* Page Header */}
            <header className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="font-inter font-semibold text-4xl lg:text-6xl text-black">Blog & Article</h1>
                <p className="font-inter text-base text-black-60 mt-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
                </p>
                <div className="mt-8 max-w-2xl mx-auto relative">
                    <input 
                        type="text" 
                        placeholder="Search article, news or recipe..."
                        className="w-full pl-14 pr-6 py-5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-dark/50 transition-shadow"
                    />
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-black-60" size={24} />
                </div>
            </header>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Blog Posts */}
                <main className="lg:col-span-2 space-y-12">
                    <BlogPostCard post={mainPost} variant="main" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {otherPosts.map((post, index) => (
                            <BlogPostCard key={index} post={post} />
                        ))}
                    </div>
                    <div className="flex justify-center pt-8">
                        <div className="flex items-center gap-2">
                            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white font-bold">1</button>
                            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 font-bold">2</button>
                            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 font-bold">3</button>
                            <span className="px-2">...</span>
                            <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 font-bold">{'>'}</button>
                        </div>
                    </div>
                </main>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <BlogSidebar />
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
