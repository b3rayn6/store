import React from 'react';
import { motion } from 'framer-motion';
import { Package, Plus } from 'lucide-react';

const EmptyProductsMessage = () => {
  return (
    <motion.div 
      className="py-20 text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <Package className="w-12 h-12 text-gray-400" />
      </motion.div>
      
      <motion.h3 
        className="text-2xl font-bold text-gray-800 mb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        No hay productos disponibles
      </motion.h3>
      
      <motion.p 
        className="text-gray-500 max-w-md mx-auto mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        El dueño de la tienda aún no ha subido productos. Pronto encontrarás aquí una gran selección de artículos.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <a 
          href="https://wa.me/584264491058" 
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
          Contactar con la tienda
        </a>
      </motion.div>
    </motion.div>
  );
};

export default EmptyProductsMessage;