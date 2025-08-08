import React, { useState, memo } from 'react'; // Importa memo
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Tag, Plus, Minus } from 'lucide-react';

const ProductDetail = memo(({ product, onClose }) => { // Envuelve el componente en memo
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [quantity, setQuantity] = useState(1); // Nuevo estado para la cantidad
  
  if (!product) return null;
  
  const {
    name,
    image,
    description,
    inStock,
    specifications = [],
    stock = 0, // Nuevo campo
    colors = [], // Nuevo campo
    onOffer = false // Nuevo campo
  } = product;
  
  // Para una galería de imágenes (en este caso solo tenemos una)
  const images = [image];
  
  // Formatear mensaje para WhatsApp
  const formatWhatsAppMessage = () => {
    const message = `Hola, estoy interesado en el producto: *${name}* (${quantity} unidades) que vi en BrayanStore. ¿Podrías darme más información?`;
    return encodeURIComponent(message);
  };

  // Abrir chat de WhatsApp
  const openWhatsApp = () => {
    if (!inStock || stock <= 0 || quantity <= 0) return;
    
    const phoneNumber = '584264491058'; // Número de teléfono del dueño
    const message = formatWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => setZoomLevel(2); // Aumentar zoom al entrar
  const handleMouseLeave = () => setZoomLevel(1); // Restablecer zoom al salir

  const handleQuantityChange = (amount) => {
    setQuantity(prevQuantity => {
      const newQuantity = prevQuantity + amount;
      if (newQuantity < 1) return 1;
      if (newQuantity > stock) return stock; // No permitir más de lo que hay en stock
      return newQuantity;
    });
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Imagen del producto con zoom */}
            <div 
              className="relative bg-gray-100 p-6 flex items-center justify-center h-[300px] md:h-[500px] overflow-hidden"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImageIndex}
                  src={images[currentImageIndex]}
                  alt={name}
                  className="w-full h-full object-contain transition-transform duration-100 ease-linear"
                  style={{
                    transform: zoomLevel > 1 
                      ? `scale(${zoomLevel}) translate(${(0.5 - mousePosition.x) * 100 / zoomLevel}%, ${(0.5 - mousePosition.y) * 100 / zoomLevel}%)`
                      : 'scale(1)', // Asegura que la imagen se vea bien sin zoom
                    transformOrigin: `${mousePosition.x * 100}% ${mousePosition.y * 100}%`
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/400x400?text=Imagen+no+disponible';
                  }}
                />
              </AnimatePresence>
              
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    className="absolute left-4 p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-gray-900"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 p-2 bg-white rounded-full shadow-md text-gray-700 hover:text-gray-900"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            
            {/* Información del producto */}
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{name}</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  inStock && stock > 0
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {inStock && stock > 0 ? 'En Stock' : 'Agotado'}
                </span>
                {onOffer && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                    <Tag className="w-4 h-4" />
                    En Oferta
                  </span>
                )}
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h3>
                <p className="text-gray-600">{description}</p>
              </div>

              {stock > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Unidades Disponibles</h3>
                  <p className="text-gray-600">{stock} unidades</p>
                </div>
              )}

              {colors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Colores Disponibles</h3>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((color, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {specifications && specifications.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Especificaciones</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <dl className="divide-y divide-gray-200">
                      {specifications.map((spec, index) => (
                        <div key={index} className="py-3 flex justify-between">
                          <dt className="text-sm font-medium text-gray-500">{spec.key}</dt>
                          <dd className="text-sm font-medium text-gray-900 text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {/* Selector de Cantidad */}
              {inStock && stock > 0 && (
                <div className="mb-6 flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900">Cantidad</h3>
                  <div className="flex items-center gap-3">
                    <motion.button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="p-2 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileTap={{ scale: 0.9 }}
                    >
                      <Minus className="w-5 h-5" />
                    </motion.button>
                    <span className="text-xl font-bold text-gray-900">{quantity}</span>
                    <motion.button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= stock}
                      className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileTap={{ scale: 0.9 }}
                    >
                      <Plus className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              )}
              
              <motion.button
                onClick={openWhatsApp}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  inStock && stock > 0 && quantity > 0
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                disabled={!inStock || stock <= 0 || quantity <= 0}
                whileHover={inStock && stock > 0 && quantity > 0 ? { scale: 1.02 } : {}}
                whileTap={inStock && stock > 0 && quantity > 0 ? { scale: 0.98 } : {}}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {inStock && stock > 0 && quantity > 0 ? 'Consultar por WhatsApp' : 'No Disponible'}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

export default ProductDetail;