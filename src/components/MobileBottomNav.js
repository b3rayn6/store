import React from 'react';
import { motion } from 'framer-motion';
import { Home, Search, ShoppingCart, Package } from 'lucide-react';

const MobileBottomNav = ({ cartItems = 0 }) => {
  const navItems = [
    { icon: Home, label: 'Inicio', href: '#' },
    { icon: Package, label: 'Productos', href: '#products-section' },
    { icon: Search, label: 'Buscar', href: '#' },
    { icon: ShoppingCart, label: 'Carrito', href: '#', badge: cartItems }
  ];

  return (
    <motion.div 
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 md:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center px-2">
        {navItems.map((item, index) => (
          <motion.a
            key={index}
            href={item.href}
            className="flex flex-col items-center justify-center py-3 px-2 relative"
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <item.icon className="w-6 h-6 text-gray-600" />
            <span className="text-xs mt-1 text-gray-600">{item.label}</span>
            {item.badge > 0 && (
              <motion.span
                className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {item.badge}
              </motion.span>
            )}
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
};

export default MobileBottomNav;