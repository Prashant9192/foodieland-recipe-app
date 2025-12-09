import React from 'react';
import InstagramPostCard from './InstagramPostCard';
import { Instagram } from 'lucide-react';

const posts = [
    {
        avatar: "/public/post/Oval.png",
        location: "Tokyo, Japan",
        image: "/public/post/insta1.png",
        caption: "The vegetables dishes need to have certain vitamin for those people",
        date: "September 19"
    },
    {
        avatar: "/public/post/Oval.png",
        location: "Tokyo, Japan",
        image: "/public/post/insta2.png",
        caption: "Sweet food can bring someone into happiness as long as they don’t eat to much",
        date: "September 19"
    },
    {
        avatar: "/public/post/Oval.png",
        location: "Tokyo, Japan",
        image: "/public/post/insta3.png",
        caption: "What are you doing before start cooking? prepare the tools or ingredients?",
        date: "September 19"
    },
    {
        avatar: "/public/post/Oval.png",
        location: "Tokyo, Japan",
        image: "/public/post/insta4.png",
        caption: "Steak never be wrong, it’s suitable for you who want romantic dinner",
        date: "September 19"
    },
];

const InstagramFeed = () => {
    return (
        <section className="bg-blue-sky/50 py-12 lg:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="font-inter font-semibold text-3xl lg:text-5xl text-black">Check out @foodieland on Instagram</h2>
                    <p className="font-inter text-base text-black-60 mt-4">
                        Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {posts.map((post, index) => (
                        <InstagramPostCard key={index} post={post} />
                    ))}
                </div>
                <div className="text-center mt-12">
                    <button className="bg-black text-white font-inter font-semibold text-sm rounded-xl px-8 py-5 flex items-center gap-3 mx-auto hover:bg-gray-800 transition-colors">
                        <span>Visit Our Instagram</span>
                        <Instagram size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
