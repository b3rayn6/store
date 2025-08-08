import React, { memo } from 'react'; // Importa memo
import { motion } from 'framer-motion';
import { Eye, Tag } from 'lucide-react';

const ProductCard = memo(({ product = {}, index = 0, onClick }) => { // Envuelve el componente en memo
  const {
    id = '',
    name = '',
    image = '',
    inStock = true,
    featured = false,
    description = '',
    onOffer = false,
    stock = 0
  } = product;
  
  // Formatear mensaje para WhatsApp
  const formatWhatsAppMessage = () => {
    const message = `Hola, estoy interesado en el producto: *${name}* que vi en BrayanStore. ¿Podrías darme más información?`;
    return encodeURIComponent(message);
  };

  // Abrir chat de WhatsApp
  const openWhatsApp = (e) => {
    e.stopPropagation(); // Evitar que se abra el modal de detalle
    if (!inStock || stock <= 0) return;
    
    const phoneNumber = '584264491058'; // Número de teléfono del dueño
    const message = formatWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      className="group bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5 }}
      onClick={() => onClick && onClick(product)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50 h-64">
        {featured && (
          <motion.div
            className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
          >
            ⭐ Destacado
          </motion.div>
        )}

        {onOffer && (
          <motion.div
            className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold z-10 flex items-center gap-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.4 }}
          >
            <Tag className="w-3 h-3" />
            Oferta
          </motion.div>
        )}

        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy" // Añadido lazy loading
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/400x400?text=Imagen+no+disponible';
          }}
        />

        {!inStock && (
          <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-4 py-2 rounded-full font-semibold">
              Agotado
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.h3
          className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.5 }}
        >
          {name}
        </motion.h3>

        {/* Stock Info */}
        <div className="mb-4 text-sm text-gray-600">
          Unidades disponibles: <span className="font-semibold">{stock}</span>
        </div>

        {/* Description */}
        <motion.p
          className="text-gray-600 text-sm mb-6 line-clamp-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.6 }}
        >
          {description}
        </motion.p>

        {/* Ver detalles y WhatsApp Button */}
        <div className="flex gap-2">
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onClick && onClick(product);
            }}
            className="flex-1 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 hover:bg-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.7 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Eye className="w-5 h-5" />
            Ver detalles
          </motion.button>

          <motion.button
            onClick={openWhatsApp}
            className={`flex-1 py-3 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              inStock && stock > 0
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg hover:scale-105'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!inStock || stock <= 0}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.8 }}
            whileHover={inStock && stock > 0 ? { scale: 1.02 } : {}}
            whileTap={inStock && stock > 0 ? { scale: 0.98 } : {}}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Consultar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
});

export default ProductCard;