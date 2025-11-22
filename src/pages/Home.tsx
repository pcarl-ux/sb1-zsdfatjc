import React from 'react';
import { Hero } from '../components/home/Hero';
import { FeaturedDestinations } from '../components/home/FeaturedDestinations';
import { Categories } from '../components/home/Categories';
import { FeaturedTours } from '../components/home/FeaturedTours';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { Newsletter } from '../components/home/Newsletter';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedDestinations />
      <FeaturedTours />
      <WhyChooseUs />
      <Newsletter />
    </>
  );
};