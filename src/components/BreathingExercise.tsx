import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BreathingExercise: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inspire' | 'expire' | 'pause'>('inspire');
  const [cycle, setCycle] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (phase === 'inspire') {
            setPhase('expire');
            return 5;
          } else if (phase === 'expire') {
            setPhase('pause');
            return 2;
          } else {
            setCycle((c) => c + 1);
            setPhase('inspire');
            return 5;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const getPhaseText = () => {
    switch (phase) {
      case 'inspire':
        return 'Inspirez';
      case 'expire':
        return 'Expirez';
      case 'pause':
        return 'Pause';
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inspire':
        return 'from-[#98FF98] to-[#66BB6A]';
      case 'expire':
        return 'from-[#ADD8E6] to-[#87CEEB]';
      case 'pause':
        return 'from-[#E6E6FA] to-[#F5F5F5]';
    }
  };

  return (
    <section
      id="pratique"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Exercice de Cohérence Cardiaque
          </h2>
          <p className="text-lg text-gray-600">
            Suivez le rythme des vibrations haptiques pour synchroniser votre
            respiration
          </p>
        </motion.div>

        <div className="bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA] rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col items-center">
            <motion.div
              className="relative mb-8"
              animate={
                isActive
                  ? {
                      scale: phase === 'inspire' ? [1, 1.3, 1] : [1, 0.8, 1],
                    }
                  : {}
              }
              transition={{
                duration: phase === 'inspire' ? 5 : phase === 'expire' ? 5 : 2,
                repeat: isActive ? Infinity : 0,
                ease: 'easeInOut',
              }}
            >
              <div
                className={`w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br ${getPhaseColor()} shadow-2xl flex items-center justify-center`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={phase}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center"
                  >
                    <p className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {getPhaseText()}
                    </p>
                    {isActive && (
                      <p className="text-4xl md:text-5xl font-bold text-white">
                        {timeLeft}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            <div className="text-center mb-8">
              <p className="text-lg text-gray-700 mb-2">
                Cycle: <span className="font-bold text-[#98FF98]">{cycle}</span>
              </p>
              <div className="flex justify-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i < cycle % 5
                        ? 'bg-[#98FF98]'
                        : 'bg-gray-300'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  />
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsActive(!isActive);
                if (!isActive) {
                  setPhase('inspire');
                  setCycle(0);
                  setTimeLeft(5);
                }
              }}
              className={`px-8 py-4 rounded-full font-semibold text-lg shadow-xl transition-all ${
                isActive
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-white hover:shadow-2xl'
              }`}
            >
              {isActive ? 'Arrêter' : 'Démarrer'}
            </motion.button>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <p className="text-3xl mb-2">⏱️</p>
                <p className="font-bold text-gray-800">5 min</p>
                <p className="text-sm text-gray-600">Durée recommandée</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <p className="text-3xl mb-2">📱</p>
                <p className="font-bold text-gray-800">Haptique</p>
                <p className="text-sm text-gray-600">Vibrations guidées</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl p-6 shadow-lg text-center"
              >
                <p className="text-3xl mb-2">💚</p>
                <p className="font-bold text-gray-800">Bien-être</p>
                <p className="text-sm text-gray-600">Réduction du stress</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BreathingExercise;
