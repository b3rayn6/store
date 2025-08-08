import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import FeaturedProducts from '../components/FeaturedProducts';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import ContactFloatingButton from '../components/ContactFloatingButton';
import ProductDetail from '../components/ProductDetail';
import { getAllProducts, getFeaturedProducts, getProductsByCategory } from '../utils/productService';
import { categories } from '../mock/categories';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Función para filtrar productos
  const filterProducts = useCallback((allProducts, category, search) => {
    let filtered = allProducts;

    // Filtrar por categoría
    if (category === 'all') {
      filtered = allProducts;
    } else if (category === 'onOffer') {
      filtered = allProducts.filter(p => p.onOffer);
    } else {
      filtered = allProducts.filter(p => p.category === category);
    }

    // Filtrar por búsqueda
    if (search && search.trim() !== '') {
      const searchTerm = search.toLowerCase().trim();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
      );
    }

    return filtered;
  }, []);

  // Cargar productos de Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const allProducts = await getAllProducts();
        setProducts(allProducts);
        
        const featured = allProducts.filter(p => p.featured);
        setFeaturedProducts(featured);
        
        // Filtrar productos basado en categoría y búsqueda
        const filtered = filterProducts(allProducts, selectedCategory, searchQuery);
        setFilteredProducts(filtered);
        
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Error al cargar los productos. Por favor, recarga la página.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchQuery, filterProducts]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery(''); // Limpiar búsqueda al cambiar categoría
    
    // Scroll suave a la sección de productos
    document.getElementById('products-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query && query.trim() !== '') {
      setSelectedCategory('all'); // Mostrar todas las categorías cuando se busca
    }
  }, []);

  const handleLogoClick = () => {
    // Esta función se llama cuando se detectan 5 clics en el logo
    // No necesitamos verificar localStorage aquí, solo navegar
    navigate('/admin');
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleExploreProducts = () => {
    setSelectedCategory('all');
    setSearchQuery(''); // Limpiar búsqueda
    document.getElementById('products-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleSeeOffers = () => {
    setSelectedCategory('onOffer');
    setSearchQuery(''); // Limpiar búsqueda
    document.getElementById('products-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  // Determinar el título de la sección
  const getSectionTitle = () => {
    if (searchQuery && searchQuery.trim() !== '') {
      return `Resultados de búsqueda: "${searchQuery}"`;
    }
    if (selectedCategory === 'onOffer') {
      return 'Productos en Oferta';
    }
    return 'Productos Disponibles';
  };

  return (
    <motion.div 
      className="min-h-screen bg-white pb-16 md:pb-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header 
        onLogoClick={handleLogoClick}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />
      
      <main>
        <Hero 
          onExploreProducts={handleExploreProducts} 
          onSeeOffers={handleSeeOffers}
        />
        
        {!isLoading && featuredProducts.length > 0 && !searchQuery && (
          <FeaturedProducts products={featuredProducts} onProductClick={handleProductClick} />
        )}
        
        {!searchQuery && (
          <CategoryFilter 
            categories={categories.concat([{ id: 'onOffer', name: 'Ofertas', icon: '🔥' }])}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        )}
        
        <div id="products-section">
          <ProductGrid 
            products={filteredProducts}
            selectedCategory={selectedCategory}
            onProductClick={handleProductClick}
            isLoading={isLoading}
            error={error}
            title={getSectionTitle()}
          />
        </div>
      </main>
      
      <Footer id="footer" />
      
      {/* Navegación inferior para móviles */}
      <MobileBottomNav />
      
      {/* Botón flotante de contacto */}
      <ContactFloatingButton />

      {/* Modal de detalle de producto */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HomePage;