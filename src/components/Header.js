import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, Home, Package, Tag, Phone, ChevronRight } from 'lucide-react';
import { categories } from '../mock/categories';

const Header = ({ onLogoClick, onCategoryChange, onSearch }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimeoutRef = useRef(null);

  // Detectar scroll para cambiar el estilo del header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '/', icon: Home },
    { name: 'Productos', href: '#products-section', icon: Package, category: 'all' }, // Añadido category: 'all'
    { name: 'Ofertas', href: '#products-section', icon: Tag, category: 'onOffer' }, // Añadido category para ofertas
    { name: 'Contacto', href: '#footer', icon: Phone } // Cambiado a ID de sección
  ];

  // Prevenir scroll cuando el menú está abierto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
    // Scroll a la sección de productos
    const element = document.getElementById('products-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Búsqueda en tiempo real
  useEffect(() => {
    if (onSearch) {
      onSearch(searchQuery);
    }
  }, [searchQuery, onSearch]);

  const handleNavLinkClick = (href, category) => {
    setIsMenuOpen(false); // Cerrar el menú móvil
    if (category && onCategoryChange) { // Verificar que onCategoryChange exista
      onCategoryChange(category); // Cambiar la categoría si se especifica
    }
    // Desplazamiento suave a la sección
    if (href.startsWith('#')) {
      const id = href.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Para enlaces externos o rutas de React Router
      window.location.href = href;
    }
  };

  const handleLogoClickInternal = () => {
    clickCountRef.current += 1;
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }
    clickTimeoutRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 1000); // Reiniciar contador si no hay clic en 1 segundo

    if (clickCountRef.current === 5) {
      onLogoClick(); // Llama a la función de HomePage para navegar al admin
      clickCountRef.current = 0; // Reiniciar contador después de 5 clics
      clearTimeout(clickTimeoutRef.current);
    }
  };

  return (
    <>
      <motion.header 
        className={`bg-white/95 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-40 transition-shadow duration-300 ${
          isScrolled ? 'shadow-md' : 'shadow-sm'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between md:justify-start"> {/* Ajuste para centrar en móvil */}
            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden p-2 text-gray-600 -ml-2"
              onClick={() => setIsMenuOpen(true)}
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="w-6 h-6" />
            </motion.button>
            
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3 cursor-pointer flex-grow md:flex-grow-0 justify-center md:justify-start" // Ajuste para centrar en móvil
              onClick={handleLogoClickInternal} // Usar la función interna para el contador
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wrNM3ubxP1T5XDmuZkHCc9hBg6RVIbyjU7Fs" 
                alt="BrayanStore Logo" 
                className="w-10 h-10 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/40x40?text=B';
                }}
              />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                BrayanStore
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 ml-auto"> {/* ml-auto para empujar a la derecha */}
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault(); // Prevenir el comportamiento por defecto del enlace
                    handleNavLinkClick(item.href, item.category);
                  }}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {item.name}
                </motion.a>
              ))}
            </nav>

            {/* Search Bar - Desktop Only */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-80 ml-8"> {/* ml-8 para espacio */}
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-400"
              />
            </form>

            {/* Admin Link */}
            <div className="flex items-center ml-auto md:ml-0"> {/* ml-auto para empujar a la derecha en móvil */}
              <motion.button
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ShoppingCart className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Search Bar - Sticky under header */}
      <div className="sticky top-[73px] z-30 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 py-3 px-4 lg:hidden">
        <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-full px-4 py-2">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
        </form>
      </div>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div 
              className="fixed inset-0 bg-black/50 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* Sidebar */}
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-50 overflow-y-auto"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
            >
              <div className="p-5 flex justify-between items-center border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wrNM3ubxP1T5XDmuZkHCc9hBg6RVIbyjU7Fs" 
                    alt="BrayanStore Logo" 
                    className="w-10 h-10 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/40x40?text=B';
                    }}
                  />
                  <h2 className="text-xl font-bold">BrayanStore</h2>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Navigation */}
              <div className="p-5 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Menú</h3>
                <nav className="space-y-1">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-gray-100 text-gray-700"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavLinkClick(item.href, item.category);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-gray-500" />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </a>
                  ))}
                </nav>
              </div>
              
              {/* Categories */}
              <div className="p-5">
                <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Categorías</h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <a
                      key={category.id}
                      href="#products-section"
                      className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-gray-100 text-gray-700"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavLinkClick('#products-section', category.id);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{category.icon}</span>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;