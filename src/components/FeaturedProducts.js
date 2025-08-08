import React, { memo } from 'react'; // Importa memo
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import ProductCard from './ProductCard';

const FeaturedProducts = memo(({ products = [], onProductClick }) => { // Envuelve el componente en memo
  if (products.length === 0) return null;

  return (
    <section className="py-12 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <Star className="w-6 h-6 text-yellow-500 fill-current" />
            <h2 className="text-2xl font-bold text-gray-900">
              Productos Destacados
            </h2>
          </div>
          
          <motion.a
            href="#products-section"
            className="text-blue-600 font-medium hover:underline"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Ver todos
          </motion.a>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onClick={onProductClick}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
});

export default FeaturedProducts;