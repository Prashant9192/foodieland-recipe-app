import React from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';

const InstagramPostCard = ({ post }) => {
    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg group">
            <div className="p-4 border-b border-gray-200 flex items-center gap-3">
                <img src={post.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover"/>
                <div>
                    <p className="font-inter font-semibold text-sm">Foodieland.</p>
                    <p className="font-inter text-xs text-black-60">{post.location}</p>
                </div>
            </div>
            <img src={post.image} alt="Instagram post" className="w-full h-64 object-cover"/>
            <div className="p-4">
                <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                        <Heart size={22} className="cursor-pointer hover:text-red-like"/>
                        <MessageCircle size={22} className="cursor-pointer hover:text-blue-500"/>
                        <Send size={22} className="cursor-pointer hover:text-green-500"/>
                    </div>
                </div>
                <p className="font-inter text-sm text-black-90 mt-3">
                    <span className="font-semibold">Foodieland.</span> {post.caption}
                </p>
                <p className="font-inter text-xs text-black-60 mt-2">{post.date}</p>
            </div>
        </div>
    );
};

export default InstagramPostCard;
