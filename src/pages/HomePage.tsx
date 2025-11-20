import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import BreathingExercise from '../components/BreathingExercise';
import Statistics from '../components/Statistics';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <BreathingExercise />
      <Statistics />
      <Footer />
    </div>
  );
};

export default HomePage;
