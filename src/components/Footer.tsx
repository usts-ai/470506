import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const links = {
    produit: ['Fonctionnalités', 'Tarifs', 'FAQ'],
    support: ['Centre d\'aide', 'Contact', 'Communauté'],
    légal: ['Confidentialité', 'Conditions', 'CGU'],
  };

  const socialLinks = [
    { icon: '📱', label: 'App Store' },
    { icon: '🐦', label: 'Twitter' },
    { icon: '📷', label: 'Instagram' },
    { icon: '💼', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#98FF98] to-[#ADD8E6] flex items-center justify-center">
                <span className="text-2xl">💚</span>
              </div>
              <span className="text-xl font-bold">Cœur Haptique</span>
            </div>
            <p className="text-gray-400 text-sm">
              Votre compagnon pour une meilleure gestion du stress et du
              bien-être grâce à la cohérence cardiaque.
            </p>
          </motion.div>

          {Object.entries(links).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h4 className="font-bold mb-4 capitalize">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#98FF98' }}
                      className="text-gray-400 hover:text-[#98FF98] transition-colors text-sm block"
                    >
                      {item}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Cœur Haptique. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#98FF98] hover:to-[#ADD8E6] transition-all"
                  aria-label={social.label}
                >
                  <span className="text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
