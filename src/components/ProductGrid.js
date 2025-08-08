import React, { memo } from 'react'; // Importa memo
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import ProductCard from './ProductCard';
import EmptyProductsMessage from './EmptyProductsMessage';

const ProductGrid = memo(({ products = [], selectedCategory = 'all', onProductClick, title = 'Productos Disponibles' }) => { // Envuelve el componente en memo
  if (products.length === 0) {
    return (
      <section className="py-12 bg-gray-50" id="products-section">
        <div className="container mx-auto px-4">
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <Package className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                {title}
              </h2>
            </div>
          </motion.div>

          <EmptyProductsMessage />
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50" id="products-section">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              {title}
            </h2>
          </div>
          
          <motion.div
            className="text-sm text-gray-600 bg-white px-4 py-2 rounded-full border"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {products.length} producto{products.length !== 1 ? 's' : ''}
          </motion.div>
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

export default ProductGrid;