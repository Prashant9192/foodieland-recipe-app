import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center text-center lg:text-left gap-8">
          <div className="lg:w-1/3">
            <h2 className="font-lobster text-2xl text-black mb-4">Foodieland.</h2>
            <p className="font-inter text-base text-black-60">Lorem ipsum dolor sit amet, consectetuipisicing elit,</p>
          </div>
          <nav className="flex justify-center flex-wrap gap-8 font-inter font-medium text-base text-black">
            <Link to="/" className="hover:text-green-dark">Home</Link>
            <Link to="/recipes" className="hover:text-green-dark">Recipes</Link>
            <Link to="/blog" className="hover:text-green-dark">Blog</Link>
            <Link to="/contact" className="hover:text-green-dark">Contact</Link>
            <Link to="/about" className="hover:text-green-dark">About us</Link>
          </nav>
        </div>
        <hr className="border-t border-black-60/10 my-12" />
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <p className="font-eudoxus-sans text-lg text-black-60">
            © {currentYear} Flowbase. Powered by Webflow
          </p>
          <div className="flex items-center space-x-5">
            <a href="#" aria-label="Facebook"><Facebook size={20} className="text-black" /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} className="text-black" /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} className="text-black" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
