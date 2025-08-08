import React from 'react';
import { motion } from 'framer-motion';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Shield,
  Truck,
  RotateCcw,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Tienda',
      links: [
        { name: 'Productos', href: '#products-section' },
        { name: 'Ofertas', href: '#' },
        { name: 'Categorías', href: '#' }
      ]
    },
    {
      title: 'Ayuda',
      links: [
        { name: 'Envíos', href: '#' },
        { name: 'Devoluciones', href: '#' },
        { name: 'Preguntas frecuentes', href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { icon: Twitter, href: '#', color: 'hover:text-sky-500' }
  ];

  const features = [
    { icon: Truck, text: 'Envío Rápido', desc: 'Bejuma, Montalbán y Miranda' },
    { icon: RotateCcw, text: 'Devoluciones', desc: 'Proceso sencillo' },
    { icon: Shield, text: 'Compra Segura', desc: '100% garantizada' },
    { icon: CreditCard, text: 'Pagos Fáciles', desc: 'Múltiples métodos' }
  ];

  const deliveryAreas = [
    { name: 'Bejuma', time: '24-48 Minutos' },
    { name: 'Montalbán', time: '24 Minutos' },
    { name: 'Miranda', time: '24-48 Minutos' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Features Section */}
      <motion.div
        className="border-b border-gray-800"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 text-center md:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
              >
                <div className="p-3 bg-blue-600 rounded-xl">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{feature.text}</h4>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wrNM3ubxP1T5XDmuZkHCc9hBg6RVIbyjU7Fs" 
                alt="BrayanStore Logo" 
                className="w-12 h-12 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/48x48?text=B';
                }}
              />
              <h3 className="text-2xl font-bold">BrayanStore</h3>
            </div>
            
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tu tienda de tecnología de confianza. Ofrecemos los mejores productos 
              con calidad garantizada y precios competitivos. Envíos rápidos a Bejuma, Montalbán y Miranda.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:+584264491058" className="flex items-center gap-2">
                  +58 426-4491058
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:brayanjosue2809@gmail.com" className="flex items-center gap-2">
                  brayanjosue2809@gmail.com
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <span>Montalbán, Carabobo, Venezuela</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`p-2 text-gray-400 ${social.color} transition-colors duration-300`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.9 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 + 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sectionIndex * 0.1 + linkIndex * 0.05 + 0.4 }}
                  >
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Delivery Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="text-lg font-semibold mb-6">Zonas de Envío</h4>
            <div className="bg-gray-800 rounded-xl p-4 mb-6">
              <ul className="space-y-3">
                {deliveryAreas.map((area, index) => (
                  <li key={index} className="flex justify-between items-center border-b border-gray-700 pb-2 last:border-0 last:pb-0">
                    <span className="text-gray-300">{area.name}</span>
                    <span className="text-green-400 text-sm font-medium">{area.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <h4 className="text-lg font-semibold mb-4">Contáctanos</h4>
            <a 
              href="https://wa.me/584264491058" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl font-medium transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contáctanos por WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <motion.div
          className="mt-12 pt-8 border-t border-gray-800 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} BrayanStore. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;