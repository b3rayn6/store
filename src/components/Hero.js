import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Zap, Shield, Truck } from 'lucide-react';

// Eliminamos el componente TypewriterText ya que no se usará
// const TypewriterText = ({ text, delay = 0, speed = 0.05 }) => {
//   const [currentText, setCurrentText] = useState('');
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     if (currentIndex < text.length) {
//       const timeout = setTimeout(() => {
//         setCurrentText(prevText => prevText + text[currentIndex]);
//         setCurrentIndex(prevIndex => prevIndex + 1);
//       }, speed * 1000);
//       return () => clearTimeout(timeout);
//     }
//   }, [currentIndex, delay, speed, text]);

//   return <>{currentText}</>;
// };

const Hero = ({ onExploreProducts, onSeeOffers }) => {
  const features = [
    { icon: Zap, text: 'Envío rápido' },
    { icon: Shield, text: 'Compra segura' },
    { icon: Star, text: 'Calidad premium' },
    { icon: Truck, text: 'Envío gratis' }
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Star className="w-4 h-4 fill-current" />
              Tienda #1 en tecnología
            </motion.div>

            <motion.h1
              className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight relative"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Descubre la
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                Tecnología
              </span>
              del Futuro
              {/* Logo de BrayanStore atrás */}
              <motion.img
                src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wrNM3ubxP1T5XDmuZkHCc9hBg6RVIbyjU7Fs"
                alt="BrayanStore Logo"
                className="absolute inset-0 w-full h-full object-contain opacity-5 z-[-1]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.05 }}
                transition={{ delay: 0.4, duration: 1.5, ease: "easeOut" }}
              />
            </motion.h1>

            <motion.p
              className="text-xl text-gray-600 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Somos BrayanStore, tu tienda de confianza con los mejores productos tecnológicos, precios increíbles y calidad garantizada.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.button
                onClick={onExploreProducts}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Explorar Productos
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                onClick={onSeeOffers}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Ofertas
              </motion.button>
            </motion.div>

            {/* Features */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 text-gray-600"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <feature.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image - Ahora solo el logo */}
          <motion.div
            className="relative flex items-center justify-center h-full min-h-[300px] lg:min-h-[500px]"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Logo en el espacio en blanco */}
            <motion.img
              src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wrNM3ubxP1T5XDmuZkHCc9hBg6RVIbyjU7Fs"
              alt="BrayanStore Logo"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 object-contain z-0 opacity-10"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: 0.1, 
                scale: 1,
                y: ["-50%", "-55%", "-50%"] // Animación de flotación
              }}
              transition={{ 
                delay: 0.8, 
                duration: 1, 
                ease: "easeOut",
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />

            {/* Floating Cards - Mantener si son relevantes sin la imagen del producto */}
            <motion.div
              className="absolute top-1/4 left-1/4 bg-white p-4 rounded-2xl shadow-xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">En Stock</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-1/4 right-1/4 bg-white p-4 rounded-2xl shadow-xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium text-gray-700">4.9/5</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;