import React from 'react';
import { useParams, Link } from 'react-router-dom';

const BlogDetailsPage = () => {
  const { slug } = useParams();
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Blog Post Details</h1>
      <p className="text-lg text-black-60">Showing details for blog post with slug: <code className="bg-gray-100 p-1 rounded">{slug}</code></p>
      <p className="mt-4">This page is a placeholder to demonstrate that blog post routing is now working.</p>
      <Link to="/blog" className="text-green-dark hover:underline mt-8 inline-block">Back to Blog</Link>
    </div>
  );
};

export default BlogDetailsPage;
