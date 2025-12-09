import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import RecipeGrid from '../components/RecipeGrid';
import LearnMore from '../components/LearnMore';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Categories />
      <RecipeGrid />
      <LearnMore />
    </>
  );
};

export default HomePage;
