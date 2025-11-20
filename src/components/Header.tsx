import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      style={{ opacity: headerOpacity }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
              <span className="text-2xl">💚</span>
            </div>
            <span className="text-lg md:text-xl font-bold text-gray-800">
              Cœur Haptique
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-6">
            <motion.a
              href="#accueil"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Accueil
            </motion.a>
            <motion.a
              href="#pratique"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Pratique
            </motion.a>
            <motion.a
              href="#statistiques"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-700 hover:text-[#98FF98] transition-colors font-medium"
            >
              Statistiques
            </motion.a>
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            Commencer
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
