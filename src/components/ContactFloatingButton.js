import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, Mail, X } from 'lucide-react';

const ContactFloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    { 
      icon: Phone, 
      label: 'Llamar', 
      action: 'tel:+584264491058',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    { 
      icon: Mail, 
      label: 'Email', 
      action: 'mailto:brayanjosue2809@gmail.com',
      color: 'bg-red-500 hover:bg-red-600'
    },
    { 
      icon: MessageCircle, 
      label: 'WhatsApp', 
      action: 'https://wa.me/584264491058',
      color: 'bg-green-500 hover:bg-green-600'
    }
  ];

  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-8 md:right-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="flex flex-col items-end space-y-3 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {contactOptions.map((option, index) => (
              <motion.a
                key={index}
                href={option.action}
                target={option.action.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`flex items-center gap-2 ${option.color} text-white py-2 px-4 rounded-full shadow-lg`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-sm font-medium">{option.label}</span>
                <option.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className={`p-4 rounded-full shadow-lg ${isOpen ? 'bg-gray-700' : 'bg-blue-600'} text-white`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </motion.button>
    </div>
  );
};

export default ContactFloatingButton;