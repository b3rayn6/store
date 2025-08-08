import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import ContactFloatingButton from './components/ContactFloatingButton';
import AdminLogin from './components/admin/AdminLogin';
import AdminPanel from './components/admin/AdminPanel';
import ProductDetail from './components/ProductDetail';
import { getAllProducts, getFeaturedProducts, getProductsByCategory } from './utils/productService';
import { categories } from './mock/categories';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState(0);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Verificar si el administrador está logueado al cargar la página
  useEffect(() => {
    const adminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    setIsAdminLoggedIn(adminLoggedIn);
    
    // Verificar si estamos en la ruta de administración
    const isAdminPath = window.location.pathname.includes('/admin');
    setIsAdminMode(isAdminPath && adminLoggedIn);
  }, []);

  // Cargar productos de Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      if (isAdminMode) return; // No cargar productos en modo admin
      
      setIsLoading(true);
      try {
        const allProducts = await getAllProducts();
        setProducts(allProducts);
        
        const featured = await getFeaturedProducts();
        setFeaturedProducts(featured);
        
        if (selectedCategory === 'all') {
          setFilteredProducts(allProducts);
        } else {
          const categoryProducts = await getProductsByCategory(selectedCategory);
          setFilteredProducts(categoryProducts);
        }
        
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Error al cargar los productos. Por favor, recarga la página.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [isAdminMode, selectedCategory]);

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setIsLoading(true);
    
    try {
      if (category === 'all') {
        setFilteredProducts(products);
      } else {
        const categoryProducts = await getProductsByCategory(category);
        setFilteredProducts(categoryProducts);
      }
    } catch (err) {
      console.error('Error fetching category products:', err);
      setError('Error al cargar los productos de esta categoría.');
    } finally {
      setIsLoading(false);
    }
    
    // Scroll suave a la sección de productos
    document.getElementById('products-section').scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleLogoClick = () => {
    if (isAdminMode) return;
    
    // Si ya estamos logueados como admin, ir directamente al panel
    if (isAdminLoggedIn) {
      setIsAdminMode(true);
      window.history.pushState({}, '', '/admin');
    } else {
      // Si no estamos logueados, mostrar pantalla de login
      setIsAdminMode(true);
    }
  };

  const handleAdminLogin = (success) => {
    setIsAdminLoggedIn(success);
    if (success) {
      window.history.pushState({}, '', '/admin');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setIsAdminMode(false);
    window.history.pushState({}, '', '/');
  };

  const handleBackToStore = () => {
    setIsAdminMode(false);
    window.history.pushState({}, '', '/');
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  if (isAdminMode) {
    return isAdminLoggedIn ? (
      <AdminPanel 
        onLogout={handleAdminLogout} 
        onBackToStore={handleBackToStore}
      />
    ) : (
      <AdminLogin onLogin={handleAdminLogin} />
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-white pb-16 md:pb-0" // Añadido padding-bottom para el menú móvil
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Header 
        cartItems={cartItems} 
        onLogoClick={handleLogoClick}
      />
      
      <main>
        <Hero />
        
        {!isLoading && featuredProducts.length > 0 && (
          <FeaturedProducts products={featuredProducts} onProductClick={handleProductClick} />
        )}
        
        <CategoryFilter 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <div id="products-section">
          <ProductGrid 
            products={filteredProducts}
            selectedCategory={selectedCategory}
            onProductClick={handleProductClick}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
      
      <Footer />
      
      {/* Navegación inferior para móviles */}
      <MobileBottomNav cartItems={cartItems} />
      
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

export default App;