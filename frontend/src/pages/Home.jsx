import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#eaeded] pb-4">
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Services />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;
