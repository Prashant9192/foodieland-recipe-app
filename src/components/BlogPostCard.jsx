import React from 'react';
import { Link } from 'react-router-dom';

const BlogPostCard = ({ post, variant = 'small' }) => {
    const { image, authorAvatar, authorName, date, title, content } = post;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (variant === 'main') {
        return (
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <Link to={`/blog/${slug}`}>
                    <img src={image} alt={title} className="w-full h-80 object-cover" />
                </Link>
                <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                        <img src={authorAvatar} alt={authorName} className="w-12 h-12 rounded-full object-cover"/>
                        <div>
                            <p className="font-inter font-bold text-base">{authorName}</p>
                            <p className="font-inter text-sm text-black-60">{date}</p>
                        </div>
                    </div>
                    <h2 className="font-inter font-semibold text-3xl text-black mb-4 leading-snug">
                        <Link to={`/blog/${slug}`} className="hover:text-green-dark transition-colors">{title}</Link>
                    </h2>
                    <p className="font-inter text-base text-black-60 leading-relaxed">
                        {content}
                    </p>
                </div>
            </div>
        );
    }

    // Small variant
    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col">
            <Link to={`/blog/${slug}`}>
                <img src={image} alt={title} className="w-full h-48 object-cover" />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-inter font-semibold text-xl text-black mb-4 flex-grow">
                    <Link to={`/blog/${slug}`} className="hover:text-green-dark transition-colors">{title}</Link>
                </h3>
                <div className="flex items-center gap-4 mt-auto">
                    <img src={authorAvatar} alt={authorName} className="w-10 h-10 rounded-full object-cover"/>
                    <div>
                        <p className="font-inter font-bold text-sm">{authorName}</p>
                        <p className="font-inter text-xs text-black-60">{date}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPostCard;
