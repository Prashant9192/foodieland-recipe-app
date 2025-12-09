import React from 'react';
import { Link } from 'react-router-dom';

const LearnMore = () => {
    return (
        <section className="py-12 lg:py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    <div className="lg:w-1/2 text-center lg:text-left">
                        <h2 className="font-inter font-semibold text-4xl lg:text-5xl text-black leading-tight">
                            Everyone can be a chef in their own kitchen
                        </h2>
                        <p className="font-inter text-base text-black-60 mt-6 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.
                        </p>
                        <Link to="/about">
                            <button className="bg-black text-white font-inter font-semibold text-sm rounded-xl px-8 py-5 mt-8 hover:bg-gray-800 transition-colors">
                                Learn More
                            </button>
                        </Link>
                    </div>
                    <div className="lg:w-1/2">
                        <img src="/public/banner2.png" alt="Happy male chef" className="relative z-10 w-full rounded-3xl" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LearnMore;
