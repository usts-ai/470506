import React from 'react';
import { motion } from 'framer-motion';

const Statistics: React.FC = () => {
  const stats = [
    {
      label: 'Sessions complétées',
      value: '47',
      icon: '✅',
      color: 'from-[#98FF98] to-[#66BB6A]',
    },
    {
      label: 'Jours consécutifs',
      value: '12',
      icon: '🔥',
      color: 'from-[#FFD700] to-[#FFA500]',
    },
    {
      label: 'Temps total',
      value: '235',
      unit: 'min',
      icon: '⏰',
      color: 'from-[#ADD8E6] to-[#87CEEB]',
    },
    {
      label: 'Niveau de stress',
      value: 'Faible',
      icon: '😌',
      color: 'from-[#E6E6FA] to-[#DDA0DD]',
    },
  ];

  const weeklyData = [
    { day: 'Lun', sessions: 3 },
    { day: 'Mar', sessions: 5 },
    { day: 'Mer', sessions: 4 },
    { day: 'Jeu', sessions: 6 },
    { day: 'Ven', sessions: 4 },
    { day: 'Sam', sessions: 3 },
    { day: 'Dim', sessions: 2 },
  ];

  const maxSessions = Math.max(...weeklyData.map((d) => d.sessions));

  return (
    <section
      id="statistiques"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5F5F5] to-[#E6E6FA]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Vos Statistiques
          </h2>
          <p className="text-lg text-gray-600">
            Suivez votre progression et votre engagement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-xl"
            >
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 mx-auto`}
              >
                <span className="text-3xl">{stat.icon}</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-800 text-center mb-2">
                {stat.value}
                {stat.unit && (
                  <span className="text-lg text-gray-600 ml-1">
                    {stat.unit}
                  </span>
                )}
              </h3>
              <p className="text-center text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 shadow-2xl"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Activité de la semaine
          </h3>
          <div className="flex items-end justify-between h-64 gap-2">
            {weeklyData.map((data, index) => (
              <motion.div
                key={data.day}
                initial={{ opacity: 0, height: 0 }}
                whileInView={{ opacity: 1, height: 'auto' }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex-1 flex flex-col items-center"
              >
                <motion.div
                  className={`w-full bg-gradient-to-t from-[#98FF98] to-[#ADD8E6] rounded-t-lg mb-2 flex items-end justify-center`}
                  initial={{ height: 0 }}
                  whileInView={{
                    height: `${(data.sessions / maxSessions) * 100}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <span className="text-white font-bold text-sm mb-1">
                    {data.sessions}
                  </span>
                </motion.div>
                <span className="text-gray-600 font-medium text-sm">
                  {data.day}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-white rounded-2xl p-6 shadow-xl">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              Recommandations
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <span className="text-[#98FF98] text-xl">✓</span>
                <span className="text-gray-700">
                  Pratiquez 3 fois par jour pour des résultats optimaux
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-[#98FF98] text-xl">✓</span>
                <span className="text-gray-700">
                  Maintenez votre série de 12 jours consécutifs
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-[#98FF98] text-xl">✓</span>
                <span className="text-gray-700">
                  Synchronisez avec votre Apple Watch pour un suivi précis
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl">
            <h4 className="text-xl font-bold text-gray-800 mb-4">
              Objectifs du jour
            </h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Sessions complétées</span>
                  <span className="font-bold text-gray-800">2/3</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className="bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '66%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Temps de pratique</span>
                  <span className="font-bold text-gray-800">10/15 min</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <motion.div
                    className="bg-gradient-to-r from-[#ADD8E6] to-[#98FF98] h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '66%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.7 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistics;
